import Stripe from 'stripe';

/**
 * Stripe Configuration
 * Initialize Stripe with secret key from environment
 */

// Initialize Stripe with your secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_YOUR_KEY_HERE', {
  apiVersion: '2023-10-16'
});

/**
 * Create a Stripe customer for a user
 */
export async function createStripeCustomer(email, name) {
  try {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        source: 'SafeRide Dashboard'
      }
    });
    return customer;
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    throw error;
  }
}

/**
 * Create a Payment Intent
 */
export async function createPaymentIntent(amount, currency = 'inr', customerId = null) {
  try {
    const params = {
      amount: Math.round(amount * 100), // Convert to smallest currency unit (paise for INR)
      currency: currency.toLowerCase(),
      automatic_payment_methods: {
        enabled: true
      }
    };

    if (customerId) {
      params.customer = customerId;
    }

    const paymentIntent = await stripe.paymentIntents.create(params);
    return paymentIntent;
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
}

/**
 * Retrieve a Payment Intent
 */
export async function retrievePaymentIntent(paymentIntentId) {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    return paymentIntent;
  } catch (error) {
    console.error('Error retrieving payment intent:', error);
    throw error;
  }
}

/**
 * Attach Payment Method to Customer
 */
export async function attachPaymentMethodToCustomer(paymentMethodId, customerId) {
  try {
    const paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId
    });
    return paymentMethod;
  } catch (error) {
    console.error('Error attaching payment method:', error);
    throw error;
  }
}

/**
 * List customer's payment methods
 */
export async function listCustomerPaymentMethods(customerId) {
  try {
    const paymentMethods = await stripe.paymentMethods.list({
      customer: customerId,
      type: 'card'
    });
    return paymentMethods.data;
  } catch (error) {
    console.error('Error listing payment methods:', error);
    throw error;
  }
}

/**
 * Detach (delete) a payment method
 */
export async function detachPaymentMethod(paymentMethodId) {
  try {
    const paymentMethod = await stripe.paymentMethods.detach(paymentMethodId);
    return paymentMethod;
  } catch (error) {
    console.error('Error detaching payment method:', error);
    throw error;
  }
}

/**
 * Confirm a Payment Intent with a Payment Method
 */
export async function confirmPaymentIntent(paymentIntentId, paymentMethodId) {
  try {
    const paymentIntent = await stripe.paymentIntents.confirm(paymentIntentId, {
      payment_method: paymentMethodId
    });
    return paymentIntent;
  } catch (error) {
    console.error('Error confirming payment intent:', error);
    throw error;
  }
}

export default stripe;
