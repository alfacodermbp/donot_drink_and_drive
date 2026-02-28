import { ObjectId } from 'mongodb';

/**
 * SavedCard Model
 * Stores user's saved payment methods (Stripe Payment Method IDs ONLY)
 * NEVER stores raw card data - only Stripe tokens
 */
export class SavedCard {
  constructor(db) {
    this.collection = db.collection('saved_cards');
  }

  async createIndexes() {
    try {
      await this.collection.createIndex({ user: 1 });
      await this.collection.createIndex({ stripePaymentMethodId: 1 }, { unique: true });
      await this.collection.createIndex({ createdAt: -1 });
      console.log('✅ SavedCard indexes created successfully');
    } catch (err) {
      console.error('❌ Error creating saved card indexes:', err.message);
    }
  }

  /**
   * Save a new payment method
   */
  async create(cardData) {
    const {
      user,
      stripePaymentMethodId,
      stripeCustomerId,
      brand,
      last4,
      expMonth,
      expYear,
      cardholderName,
      isDefault
    } = cardData;

    // If this is default, unset all other defaults for this user
    if (isDefault) {
      await this.collection.updateMany(
        { user: new ObjectId(user) },
        { $set: { isDefault: false } }
      );
    }

    const card = {
      user: new ObjectId(user),
      stripePaymentMethodId, // Stripe token (pm_xxx)
      stripeCustomerId, // Stripe customer ID (cus_xxx)
      brand: brand || 'Unknown', // visa, mastercard, amex, etc.
      last4: last4 || '0000',
      expMonth: Number(expMonth),
      expYear: Number(expYear),
      cardholderName: cardholderName || 'Card Holder',
      isDefault: isDefault || false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await this.collection.insertOne(card);
    return {
      ...card,
      _id: result.insertedId
    };
  }

  /**
   * Get all saved cards for a user
   */
  async findByUserId(userId) {
    return await this.collection
      .find({ user: new ObjectId(userId) })
      .sort({ isDefault: -1, createdAt: -1 })
      .toArray();
  }

  /**
   * Get specific card by ID
   */
  async findById(cardId) {
    return await this.collection.findOne({ _id: new ObjectId(cardId) });
  }

  /**
   * Get card by Stripe Payment Method ID
   */
  async findByPaymentMethodId(paymentMethodId) {
    return await this.collection.findOne({ stripePaymentMethodId: paymentMethodId });
  }

  /**
   * Get user's default card
   */
  async findDefaultByUserId(userId) {
    return await this.collection.findOne({
      user: new ObjectId(userId),
      isDefault: true
    });
  }

  /**
   * Set a card as default
   */
  async setDefault(cardId, userId) {
    // First, unset all defaults for this user
    await this.collection.updateMany(
      { user: new ObjectId(userId) },
      { $set: { isDefault: false } }
    );

    // Then set the specified card as default
    const result = await this.collection.updateOne(
      { _id: new ObjectId(cardId), user: new ObjectId(userId) },
      { $set: { isDefault: true, updatedAt: new Date() } }
    );

    return result.modifiedCount > 0;
  }

  /**
   * Delete a saved card
   */
  async delete(cardId, userId) {
    const result = await this.collection.deleteOne({
      _id: new ObjectId(cardId),
      user: new ObjectId(userId)
    });
    return result.deletedCount > 0;
  }

  /**
   * Update card details (e.g., after Stripe update)
   */
  async update(cardId, updateData) {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(cardId) },
      {
        $set: {
          ...updateData,
          updatedAt: new Date()
        }
      }
    );
    return result.modifiedCount > 0;
  }
}
