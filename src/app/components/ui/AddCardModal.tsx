import React, { useState } from 'react';
import { X, Plus, CreditCard, Check } from 'lucide-react';
import { CardNumberElement, CardExpiryElement, CardCvcElement, useStripe, useElements } from '@stripe/react-stripe-js';

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  userId: string;
}

const STRIPE_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#fff',
      fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
      fontSize: '16px',
      fontWeight: '500',
      '::placeholder': {
        color: '#64748B',
      },
      iconColor: '#14B8A6',
    },
    invalid: {
      color: '#EF4444',
      iconColor: '#EF4444',
    },
    complete: {
      color: '#10B981',
      iconColor: '#10B981',
    },
  },
};

export const AddCardModal: React.FC<AddCardModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  userId
}) => {
  const stripe = useStripe();
  const elements = useElements();
  
  const [cardholderName, setCardholderName] = useState('');
  const [setAsDefault, setSetAsDefault] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cardNumberComplete, setCardNumberComplete] = useState(false);
  const [cardExpiryComplete, setCardExpiryComplete] = useState(false);
  const [cardCvcComplete, setCardCvcComplete] = useState(false);
  const [cardBrand, setCardBrand] = useState<string>('unknown');
  const [showSuccess, setShowSuccess] = useState(false);

  const isFormValid = stripe && elements && cardNumberComplete && cardExpiryComplete && cardCvcComplete && cardholderName.trim().length > 0;

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    if (!cardholderName.trim()) {
      setError('Please enter cardholder name');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const cardNumberElement = elements.getElement(CardNumberElement);
      if (!cardNumberElement) {
        throw new Error('Card element not found');
      }

      // Create payment method
      const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardNumberElement,
        billing_details: {
          name: cardholderName,
        },
      });

      if (stripeError) {
        throw new Error(stripeError.message);
      }

      if (!paymentMethod) {
        throw new Error('Failed to create payment method');
      }

      // Save to backend
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/payment/add-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          paymentMethodId: paymentMethod.id,
          cardholderName,
          setAsDefault
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save card');
      }

      // Show success animation
      setShowSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        resetForm();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetForm = () => {
    setCardholderName('');
    setSetAsDefault(false);
    setError(null);
    setCardNumberComplete(false);
    setCardExpiryComplete(false);
    setCardCvcComplete(false);
    setCardBrand('unknown');
    setShowSuccess(false);
    elements?.getElement(CardNumberElement)?.clear();
    elements?.getElement(CardExpiryElement)?.clear();
    elements?.getElement(CardCvcElement)?.clear();
  };

  const handleClose = () => {
    if (!isProcessing) {
      resetForm();
      onClose();
    }
  };

  const handleCardNumberChange = (event: any) => {
    setCardNumberComplete(event.complete);
    setCardBrand(event.brand || 'unknown');
    if (event.error) {
      setError(event.error.message);
    } else if (error) {
      setError(null);
    }
  };

  const handleCardExpiryChange = (event: any) => {
    setCardExpiryComplete(event.complete);
    if (event.error) {
      setError(event.error.message);
    } else if (error && !event.empty) {
      setError(null);
    }
  };

  const handleCardCvcChange = (event: any) => {
    setCardCvcComplete(event.complete);
    if (event.error) {
      setError(event.error.message);
    } else if (error && !event.empty) {
      setError(null);
    }
  };

  const getCardBrandIcon = () => {
    switch (cardBrand) {
      case 'visa':
        return '💳';
      case 'mastercard':
        return '💳';
      case 'amex':
        return '💳';
      case 'discover':
        return '💳';
      default:
        return '💳';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={handleClose}
      />
      
      {/* Modal with Glassmorphism */}
      <div className="relative bg-gradient-to-br from-[#0B1220]/95 via-[#0F1829]/95 to-[#0B1220]/95 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full border border-teal-500/20 shadow-[0_0_40px_rgba(20,184,166,0.15)] animate-scale-in">
        {/* Close Button */}
        <button
          onClick={handleClose}
          disabled={isProcessing}
          className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
              <Plus className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-bold text-white">Add New Card</h2>
          </div>
          <p className="text-gray-400 text-sm">Securely save your payment method</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Cardholder Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Cardholder Name
            </label>
            <input
              type="text"
              value={cardholderName}
              onChange={(e) => setCardholderName(e.target.value)}
              placeholder="JOHN DOE"
              disabled={isProcessing}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all disabled:opacity-50 uppercase"
            />
          </div>

          {/* Card Number */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <span className="text-lg">{getCardBrandIcon()}</span>
              Card Number
              {cardNumberComplete && <Check className="w-4 h-4 text-emerald-400 ml-auto" />}
            </label>
            <div className="relative p-4 bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-xl focus-within:ring-2 focus-within:ring-teal-500/50 focus-within:border-teal-500/30 focus-within:shadow-[0_0_20px_rgba(20,184,166,0.2)] transition-all duration-300">
              <CardNumberElement 
                options={STRIPE_ELEMENT_OPTIONS} 
                onChange={handleCardNumberChange}
              />
            </div>
          </div>

          {/* Expiry & CVC */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                Expiry Date
                {cardExpiryComplete && <Check className="w-4 h-4 text-emerald-400" />}
              </label>
              <div className="p-4 bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-xl focus-within:ring-2 focus-within:ring-teal-500/50 focus-within:border-teal-500/30 focus-within:shadow-[0_0_20px_rgba(20,184,166,0.2)] transition-all duration-300">
                <CardExpiryElement 
                  options={STRIPE_ELEMENT_OPTIONS}
                  onChange={handleCardExpiryChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                CVC
                {cardCvcComplete && <Check className="w-4 h-4 text-emerald-400" />}
              </label>
              <div className="p-4 bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-xl focus-within:ring-2 focus-within:ring-teal-500/50 focus-within:border-teal-500/30 focus-within:shadow-[0_0_20px_rgba(20,184,166,0.2)] transition-all duration-300">
                <CardCvcElement 
                  options={STRIPE_ELEMENT_OPTIONS}
                  onChange={handleCardCvcChange}
                />
              </div>
            </div>
          </div>

          {/* Set as Default */}
          <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
            <input
              type="checkbox"
              id="setAsDefault"
              checked={setAsDefault}
              onChange={(e) => setSetAsDefault(e.target.checked)}
              disabled={isProcessing}
              className="w-5 h-5 rounded border-2 border-white/20 bg-transparent checked:bg-teal-500 checked:border-teal-500 focus:ring-2 focus:ring-teal-500/50 transition-all cursor-pointer disabled:opacity-50"
            />
            <label htmlFor="setAsDefault" className="text-sm text-gray-300 cursor-pointer">
              Set as default payment method
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid || isProcessing}
            className="w-full py-4 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-500 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(20,184,166,0.4)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none flex items-center justify-center gap-2 relative overflow-hidden group"
          >
            {showSuccess ? (
              <>
                <Check className="w-5 h-5 animate-bounce" />
                Card Added!
              </>
            ) : isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                Add Card
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>

          {/* Security Notice */}
          <p className="text-xs text-gray-500 text-center">
            🔒 Your payment information is encrypted and secure
          </p>
        </form>
      </div>
    </div>
  );
};
