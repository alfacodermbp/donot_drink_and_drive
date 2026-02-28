import { ObjectId } from 'mongodb';

export class Ride {
  constructor(db) {
    this.collection = db.collection('rides');
  }

  async createIndexes() {
    try {
      // Index for faster user ride queries
      await this.collection.createIndex({ user: 1 });
      await this.collection.createIndex({ createdAt: -1 });
    } catch (err) {
      console.error('Error creating ride indexes:', err.message);
    }
  }

  async create(rideData) {
    const { user, pickupLocation, dropoffLocation, date, status, price } = rideData;

    const ride = {
      user: new ObjectId(user),
      pickupLocation: pickupLocation || '',
      dropoffLocation: dropoffLocation || '',
      date: date || new Date(),
      status: status || 'pending',
      price: price || 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await this.collection.insertOne(ride);

    return {
      _id: result.insertedId,
      ...ride
    };
  }

  async findByUserId(userId) {
    const rides = await this.collection
      .find({ user: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .toArray();
    
    return rides;
  }

  async findById(rideId) {
    const ride = await this.collection.findOne({ _id: new ObjectId(rideId) });
    return ride;
  }

  async updateStatus(rideId, status) {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(rideId) },
      { $set: { status, updatedAt: new Date() } }
    );
    return result;
  }
}
