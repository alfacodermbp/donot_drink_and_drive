import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { StripePaymentForm } from './StripePaymentForm';
import { X, Loader2 } from 'lucide-react';

// Initialize Stripe (use your publishable key)
const STRIPE_KEY = (import.meta as any).env?.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_YOUR_KEY_HERE';
const stripePromise = loadStripe(STRIPE_KEY);

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  rideId?: string;
  onSuccess: (paymentIntentId: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  amount,
  rideId,
  onSuccess
}) => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && !clientSecret) {
      createPaymentIntent();
    }
  }, [isOpen]);

  const createPaymentIntent = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/payment/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount,
          currency: 'inr',
          rideId
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to create payment intent');
      }

      setClientSecret(data.clientSecret);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = async (paymentIntentId: string) => {
    try {
      // Confirm payment on backend
      const token = localStorage.getItem('authToken');
      await fetch('http://localhost:5000/api/payment/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          paymentIntentId,
          rideId
        })
      });

      onSuccess(paymentIntentId);
      onClose();
    } catch (err) {
      console.error('Error confirming payment:', err);
    }
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 backdrop-blur-md"
        style={{ backgroundColor: 'rgba(11, 18, 32, 0.95)' }}
        onClick={onClose}
      />

      {/* Modal */}
      <div 
        className="relative w-full max-w-lg rounded-3xl border border-white/10 p-8 animate-scale-in"
        style={{
          background: 'linear-gradient(135deg, rgba(31, 41, 55, 0.95) 0%, rgba(17, 24, 39, 0.98) 100%)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white text-2xl font-bold">Complete Payment</h2>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-white transition-colors p-2 hover:bg-white/5 rounded-xl"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="w-12 h-12 text-[#14B8A6] animate-spin mb-4" />
            <p className="text-[#9CA3AF] font-light">Setting up secure payment...</p>
          </div>
        ) : error ? (
          <div className="p-6 rounded-2xl border border-red-500/30 bg-red-500/10">
            <p className="text-red-400 text-sm font-light mb-4">{error}</p>
            <button
              onClick={() => {
                setError(null);
                setClientSecret(null);
                createPaymentIntent();
              }}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all duration-300 text-sm font-medium"
            >
              Try Again
            </button>
          </div>
        ) : clientSecret ? (
          <Elements 
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: {
                theme: 'night',
                variables: {
                  colorPrimary: '#14B8A6',
                  colorBackground: '#1F2937',
                  colorText: '#FFFFFF',
                  colorDanger: '#EF4444',
                  fontFamily: 'system-ui, sans-serif',
                  spacingUnit: '4px',
                  borderRadius: '12px'
                }
              }
            }}
          >
            <StripePaymentForm
              amount={amount}
              rideId={rideId}
              onSuccess={handleSuccess}
              onError={handleError}
            />
          </Elements>
        ) : null}
      </div>
    </div>
  );
};
