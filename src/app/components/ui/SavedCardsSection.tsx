import React, { useState, useEffect } from 'react';
import { Plus, CreditCard as CreditCardIcon } from 'lucide-react';
import { CreditCardComponent } from './CreditCardComponent';
import { AddCardModal } from './AddCardModal';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe((import.meta as any).env.VITE_STRIPE_PUBLISHABLE_KEY || '');

interface SavedCard {
  _id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  cardholderName: string;
  isDefault: boolean;
}

interface SavedCardsSectionProps {
  userId: string;
  onCardSelect?: (cardId: string) => void;
}

export const SavedCardsSection: React.FC<SavedCardsSectionProps> = ({ 
  userId,
  onCardSelect 
}) => {
  const [cards, setCards] = useState<SavedCard[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/payment/cards', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCards(data.cards || []);
        
        // Auto-select default card
        const defaultCard = data.cards?.find((card: SavedCard) => card.isDefault);
        if (defaultCard) {
          setSelectedCardId(defaultCard._id);
          onCardSelect?.(defaultCard._id);
        }
      }
    } catch (error) {
      console.error('Failed to fetch cards:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetDefault = async (cardId: string) => {
    setIsProcessing(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/payment/set-default/${cardId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Update local state
        setCards(prev => prev.map(card => ({
          ...card,
          isDefault: card._id === cardId
        })));
        setSelectedCardId(cardId);
        onCardSelect?.(cardId);
      }
    } catch (error) {
      console.error('Failed to set default card:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDelete = async (cardId: string) => {
    if (!confirm('Are you sure you want to remove this card?')) {
      return;
    }

    setIsProcessing(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/payment/remove-card/${cardId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Remove from local state
        setCards(prev => prev.filter(card => card._id !== cardId));
        if (selectedCardId === cardId) {
          setSelectedCardId(null);
        }
      }
    } catch (error) {
      console.error('Failed to delete card:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSelect = (cardId: string) => {
    setSelectedCardId(cardId);
    onCardSelect?.(cardId);
  };

  const handleAddSuccess = () => {
    fetchCards(); // Refresh the list
  };

  // Loading Skeleton
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">Saved Cards</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-2xl bg-white/5 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  // Empty State
  if (cards.length === 0) {
    return (
      <>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Saved Cards</h3>
          </div>
          
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-12">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
            </div>

            <div className="relative text-center max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border border-teal-500/30 flex items-center justify-center">
                <CreditCardIcon className="w-10 h-10 text-teal-400" strokeWidth={1.5} />
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-3">No Saved Cards Yet</h4>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Add a payment method to make future bookings faster and easier
              </p>
              
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-300"
              >
                <Plus className="w-5 h-5" strokeWidth={2.5} />
                Add Your First Card
              </button>
            </div>
          </div>
        </div>

        <Elements stripe={stripePromise}>
          <AddCardModal
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onSuccess={handleAddSuccess}
            userId={userId}
          />
        </Elements>
      </>
    );
  }

  // Cards Display
  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Saved Cards</h3>
            <p className="text-gray-400 text-sm mt-1">{cards.length} card{cards.length !== 1 ? 's' : ''} on file</p>
          </div>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            disabled={isProcessing}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-300 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            Add Card
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <CreditCardComponent
              key={card._id}
              id={card._id}
              brand={card.brand}
              last4={card.last4}
              expMonth={card.expMonth}
              expYear={card.expYear}
              cardholderName={card.cardholderName}
              isDefault={card.isDefault}
              isSelected={selectedCardId === card._id}
              onSelect={() => handleSelect(card._id)}
              onSetDefault={() => handleSetDefault(card._id)}
              onDelete={() => handleDelete(card._id)}
            />
          ))}
        </div>
      </div>

      <Elements stripe={stripePromise}>
        <AddCardModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSuccess={handleAddSuccess}
          userId={userId}
        />
      </Elements>
    </>
  );
};
