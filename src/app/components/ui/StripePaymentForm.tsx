import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Loader2, CreditCard, Shield } from 'lucide-react';

interface StripePaymentFormProps {
  amount: number;
  rideId?: string;
  onSuccess: (paymentIntentId: string) => void;
  onError: (error: string) => void;
}

export const StripePaymentForm: React.FC<StripePaymentFormProps> = ({
  amount,
  rideId,
  onSuccess,
  onError
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      onError('Stripe has not loaded yet');
      return;
    }

    setProcessing(true);
    setErrorMessage(null);

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        throw new Error(submitError.message);
      }

      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: 'if_required'
      });

      if (error) {
        throw new Error(error.message);
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        onSuccess(paymentIntent.id);
      } else {
        throw new Error('Payment failed');
      }
    } catch (error: any) {
      const message = error.message || 'Payment failed. Please try again.';
      setErrorMessage(message);
      onError(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Payment Amount Display */}
      <div className="p-6 rounded-2xl border border-white/10" style={{
        background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)'
      }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, #14B8A6 0%, #10B981 100%)'
            }}>
              <CreditCard className="w-6 h-6 text-[#0B1220]" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-[#9CA3AF] text-sm font-light">Amount to Pay</div>
              <div className="text-white text-3xl font-black leading-none mt-1">₹{amount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stripe Payment Element */}
      <div className="p-6 rounded-2xl border border-white/10 bg-[#1F2937]/30">
        <PaymentElement 
          options={{
            layout: 'tabs',
            paymentMethodOrder: ['card']
          }}
        />
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10">
          <p className="text-red-400 text-sm font-light">{errorMessage}</p>
        </div>
      )}

      {/* Security Badge */}
      <div className="flex items-center gap-2 text-[#9CA3AF] text-xs font-light">
        <Shield className="w-4 h-4 text-[#14B8A6]" />
        <span>Secured by Stripe. Your card details are never stored on our servers.</span>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full px-6 py-4 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
        style={{
          background: processing ? '#6B7280' : 'linear-gradient(135deg, #14B8A6 0%, #10B981 100%)',
          color: '#0B1220',
          boxShadow: processing ? 'none' : '0 10px 30px rgba(20, 184, 166, 0.3)'
        }}
      >
        {/* Hover Glow */}
        {!processing && (
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        )}
        
        <span className="relative flex items-center justify-center gap-2">
          {processing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing Payment...
            </>
          ) : (
            <>
              <Shield className="w-5 h-5" />
              Pay ₹{amount}
            </>
          )}
        </span>
      </button>
    </form>
  );
};
