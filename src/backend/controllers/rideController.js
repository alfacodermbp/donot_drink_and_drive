import Ride from '../models/Ride.js';
import mongoose from 'mongoose';

export async function createRide(req, res) {
  try {
    const { pickup, drop, status, fare, userId } = req.body;

    if (!pickup || !drop) {
      return res.status(400).json({ success: false, message: 'pickup and drop are required' });
    }

    const ride = await Ride.create({ pickup, drop, status, fare, userId });
    return res.status(201).json({ success: true, data: ride });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
}

export async function getAllRides(req, res) {
  try {
    const rides = await Ride.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, count: rides.length, data: rides });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
}

export async function getRideById(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid ride id' });
    }

    const ride = await Ride.findById(id).lean();
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    return res.status(200).json({ success: true, data: ride });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
}
