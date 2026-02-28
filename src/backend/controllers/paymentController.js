import { Payment } from '../models/Payment.js';
import { SavedCard } from '../models/SavedCard.js';
import { Ride } from '../models/Ride.js';
import { User } from '../models/User.js';
import {
  createPaymentIntent,
  retrievePaymentIntent,
  createStripeCustomer,
  attachPaymentMethodToCustomer,
  listCustomerPaymentMethods,
  detachPaymentMethod
} from '../stripe.js';

/**
 * POST /api/payment/create-intent
 * Create a Stripe Payment Intent
 */
export async function createIntent(req, res) {
  try {
    const userId = req.user.id;
    const { amount, currency = 'inr', rideId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid amount is required'
      });
    }

    const db = req.app.locals.db;
    const userModel = new User(db);
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get or create Stripe customer
    let stripeCustomerId = user.stripeCustomerId;
    if (!stripeCustomerId) {
      const customer = await createStripeCustomer(user.email, user.name);
      stripeCustomerId = customer.id;

      // Save customer ID to user
      await userModel.update(userId, { stripeCustomerId });
    }

    // Create Payment Intent
    const paymentIntent = await createPaymentIntent(amount, currency, stripeCustomerId);

    // Save payment record
    const paymentModel = new Payment(db);
    const payment = await paymentModel.create({
      user: userId,
      ride: rideId || null,
      amount,
      currency,
      stripePaymentIntentId: paymentIntent.id,
      stripeCustomerId,
      status: 'pending'
    });

    return res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      paymentId: payment._id.toString()
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create payment intent',
      error: error.message
    });
  }
}

/**
 * POST /api/payment/confirm
 * Confirm payment and update ride status
 */
export async function confirmPayment(req, res) {
  try {
    const userId = req.user.id;
    const { paymentIntentId, rideId } = req.body;

    if (!paymentIntentId) {
      return res.status(400).json({
        success: false,
        message: 'Payment Intent ID is required'
      });
    }

    const db = req.app.locals.db;

    // Retrieve payment intent from Stripe
    const paymentIntent = await retrievePaymentIntent(paymentIntentId);

    // Update payment record
    const paymentModel = new Payment(db);
    const payment = await paymentModel.findByPaymentIntentId(paymentIntentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment record not found'
      });
    }

    // Verify user owns this payment
    if (payment.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    // Update payment status
    await paymentModel.updateStatus(payment._id.toString(), paymentIntent.status, {
      paymentMethod: paymentIntent.payment_method,
      chargeId: paymentIntent.latest_charge
    });

    // If payment succeeded and ride exists, update ride
    if (paymentIntent.status === 'succeeded' && rideId) {
      const rideModel = new Ride(db);
      await rideModel.updateStatus(rideId, 'accepted');
    }

    return res.status(200).json({
      success: true,
      status: paymentIntent.status,
      payment: {
        id: payment._id.toString(),
        amount: payment.amount,
        status: paymentIntent.status
      }
    });
  } catch (error) {
    console.error('Confirm payment error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to confirm payment',
      error: error.message
    });
  }
}

/**
 * POST /api/payment/add-card
 * Add a new payment method
 */
export async function addCard(req, res) {
  try {
    const userId = req.user.id;
    const { paymentMethodId, cardholderName, setAsDefault = false } = req.body;

    if (!paymentMethodId) {
      return res.status(400).json({
        success: false,
        message: 'Payment Method ID is required'
      });
    }

    const db = req.app.locals.db;
    const userModel = new User(db);
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get or create Stripe customer
    let stripeCustomerId = user.stripeCustomerId;
    if (!stripeCustomerId) {
      const customer = await createStripeCustomer(user.email, user.name);
      stripeCustomerId = customer.id;
      await userModel.update(userId, { stripeCustomerId });
    }

    // Attach payment method to customer
    const paymentMethod = await attachPaymentMethodToCustomer(paymentMethodId, stripeCustomerId);

    // Save to database
    const savedCardModel = new SavedCard(db);
    const savedCard = await savedCardModel.create({
      user: userId,
      stripePaymentMethodId: paymentMethod.id,
      stripeCustomerId,
      brand: paymentMethod.card.brand,
      last4: paymentMethod.card.last4,
      expMonth: paymentMethod.card.exp_month,
      expYear: paymentMethod.card.exp_year,
      cardholderName: cardholderName || user.name || 'Card Holder',
      isDefault: setAsDefault
    });

    return res.status(200).json({
      success: true,
      card: {
        id: savedCard._id.toString(),
        brand: savedCard.brand,
        last4: savedCard.last4,
        expMonth: savedCard.expMonth,
        expYear: savedCard.expYear,
        cardholderName: savedCard.cardholderName,
        isDefault: savedCard.isDefault
      }
    });
  } catch (error) {
    console.error('Add card error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to add card',
      error: error.message
    });
  }
}

/**
 * GET /api/payment/cards
 * Get user's saved cards
 */
export async function getSavedCards(req, res) {
  try {
    const userId = req.user.id;
    const db = req.app.locals.db;

    const savedCardModel = new SavedCard(db);
    const cards = await savedCardModel.findByUserId(userId);

    return res.status(200).json({
      success: true,
      cards: cards.map(card => ({
        id: card._id.toString(),
        brand: card.brand,
        last4: card.last4,
        expMonth: card.expMonth,
        expYear: card.expYear,
        cardholderName: card.cardholderName || 'Card Holder',
        isDefault: card.isDefault
      }))
    });
  } catch (error) {
    console.error('Get saved cards error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve saved cards',
      error: error.message
    });
  }
}

/**
 * PUT /api/payment/set-default/:cardId
 * Set a card as default
 */
export async function setDefaultCard(req, res) {
  try {
    const userId = req.user.id;
    const { cardId } = req.params;

    const db = req.app.locals.db;
    const savedCardModel = new SavedCard(db);

    // Verify card exists and belongs to user
    const card = await savedCardModel.findById(cardId);
    if (!card) {
      return res.status(404).json({
        success: false,
        message: 'Card not found'
      });
    }

    if (card.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    // Set as default
    await savedCardModel.setDefault(cardId, userId);

    return res.status(200).json({
      success: true,
      message: 'Card set as default successfully'
    });
  } catch (error) {
    console.error('Set default card error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to set default card',
      error: error.message
    });
  }
}

/**
 * DELETE /api/payment/remove-card/:cardId
 * Delete a saved card
 */
export async function removeCard(req, res) {
  try {
    const userId = req.user.id;
    const { cardId } = req.params;

    const db = req.app.locals.db;
    const savedCardModel = new SavedCard(db);

    // Get card to get payment method ID
    const card = await savedCardModel.findById(cardId);
    if (!card) {
      return res.status(404).json({
        success: false,
        message: 'Card not found'
      });
    }

    // Verify ownership
    if (card.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    // Detach from Stripe
    await detachPaymentMethod(card.stripePaymentMethodId);

    // Delete from database
    await savedCardModel.delete(cardId, userId);

    return res.status(200).json({
      success: true,
      message: 'Card removed successfully'
    });
  } catch (error) {
    console.error('Remove card error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to remove card',
      error: error.message
    });
  }
}

/**
 * GET /api/payment/history
 * Get user's payment history
 */
export async function getPaymentHistory(req, res) {
  try {
    const userId = req.user.id;
    const db = req.app.locals.db;

    const paymentModel = new Payment(db);
    const payments = await paymentModel.findByUserId(userId);

    return res.status(200).json({
      success: true,
      payments: payments.map(payment => ({
        id: payment._id.toString(),
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        rideId: payment.ride?.toString(),
        createdAt: payment.createdAt
      }))
    });
  } catch (error) {
    console.error('Get payment history error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve payment history',
      error: error.message
    });
  }
}
