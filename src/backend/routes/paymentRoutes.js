import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import {
  createIntent,
  confirmPayment,
  addCard,
  getSavedCards,
  setDefaultCard,
  removeCard,
  getPaymentHistory
} from '../controllers/paymentController.js';

const router = express.Router();

/**
 * POST /api/payment/create-intent
 * Create a Stripe Payment Intent
 * Body: { amount: number, currency: string, rideId: string }
 */
router.post('/create-intent', authMiddleware, createIntent);

/**
 * POST /api/payment/confirm
 * Confirm payment status after Stripe processing
 * Body: { paymentIntentId: string, rideId: string }
 */
router.post('/confirm', authMiddleware, confirmPayment);

/**
 * POST /api/payment/add-card
 * Add a new payment method
 * Body: { paymentMethodId: string, cardholderName: string, setAsDefault: boolean }
 */
router.post('/add-card', authMiddleware, addCard);

/**
 * GET /api/payment/cards
 * Get user's saved payment methods
 */
router.get('/cards', authMiddleware, getSavedCards);

/**
 * PUT /api/payment/set-default/:cardId
 * Set a card as default
 */
router.put('/set-default/:cardId', authMiddleware, setDefaultCard);

/**
 * DELETE /api/payment/remove-card/:cardId
 * Delete a saved payment method
 */
router.delete('/remove-card/:cardId', authMiddleware, removeCard);

/**
 * GET /api/payment/history
 * Get user's payment history
 */
router.get('/history', authMiddleware, getPaymentHistory);

export default router;
