import { ObjectId } from 'mongodb';

/**
 * Payment Model
 * Stores payment transaction history
 */
export class Payment {
  constructor(db) {
    this.collection = db.collection('payments');
  }

  async createIndexes() {
    try {
      await this.collection.createIndex({ user: 1 });
      await this.collection.createIndex({ ride: 1 });
      await this.collection.createIndex({ stripePaymentIntentId: 1 }, { unique: true, sparse: true });
      await this.collection.createIndex({ createdAt: -1 });
      console.log('✅ Payment indexes created successfully');
    } catch (err) {
      console.error('❌ Error creating payment indexes:', err.message);
    }
  }

  /**
   * Create new payment record
   */
  async create(paymentData) {
    const {
      user,
      ride,
      amount,
      currency,
      stripePaymentIntentId,
      stripeCustomerId,
      paymentMethodId,
      status
    } = paymentData;

    const payment = {
      user: new ObjectId(user),
      ride: ride ? new ObjectId(ride) : null,
      amount: Number(amount),
      currency: currency || 'inr',
      stripePaymentIntentId: stripePaymentIntentId || null,
      stripeCustomerId: stripeCustomerId || null,
      paymentMethodId: paymentMethodId || null,
      status: status || 'pending', // pending, succeeded, failed, canceled
      metadata: {},
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await this.collection.insertOne(payment);
    return {
      ...payment,
      _id: result.insertedId
    };
  }

  /**
   * Update payment status
   */
  async updateStatus(paymentId, status, metadata = {}) {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(paymentId) },
      {
        $set: {
          status,
          metadata,
          updatedAt: new Date()
        }
      }
    );
    return result.modifiedCount > 0;
  }

  /**
   * Find payment by Stripe Payment Intent ID
   */
  async findByPaymentIntentId(intentId) {
    return await this.collection.findOne({ stripePaymentIntentId: intentId });
  }

  /**
   * Find payment by ID
   */
  async findById(paymentId) {
    return await this.collection.findOne({ _id: new ObjectId(paymentId) });
  }

  /**
   * Get all payments for a user
   */
  async findByUserId(userId) {
    return await this.collection
      .find({ user: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .toArray();
  }

  /**
   * Get payment for specific ride
   */
  async findByRideId(rideId) {
    return await this.collection.findOne({ ride: new ObjectId(rideId) });
  }
}
