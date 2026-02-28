import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { Ride } from '../models/Ride.js';

const router = express.Router();

/**
 * GET /api/rides/my
 * Get logged-in user's rides
 * Protected route
 */
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const db = req.app.locals.db;
    const rideModel = new Ride(db);

    // Get all rides for this user
    const rides = await rideModel.findByUserId(userId);

    return res.status(200).json({
      success: true,
      count: rides.length,
      rides: rides.map(ride => ({
        _id: ride._id.toString(),
        pickupLocation: ride.pickupLocation,
        dropoffLocation: ride.dropoffLocation,
        date: ride.date,
        status: ride.status,
        price: ride.price,
        createdAt: ride.createdAt
      }))
    });
  } catch (err) {
    console.error('Get user rides error occurred');
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve rides'
    });
  }
});

/**
 * POST /api/rides
 * Create new ride
 * Protected route
 */
router.post('/', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { pickupLocation, dropoffLocation, price } = req.body;

    if (!pickupLocation || !dropoffLocation) {
      return res.status(400).json({
        success: false,
        message: 'Pickup and dropoff locations are required'
      });
    }

    const db = req.app.locals.db;
    const rideModel = new Ride(db);

    const ride = await rideModel.create({
      user: userId,
      pickupLocation,
      dropoffLocation,
      price: price || 0,
      status: 'pending'
    });

    return res.status(201).json({
      success: true,
      message: 'Ride created successfully',
      ride: {
        _id: ride._id.toString(),
        pickupLocation: ride.pickupLocation,
        dropoffLocation: ride.dropoffLocation,
        status: ride.status,
        price: ride.price,
        createdAt: ride.createdAt
      }
    });
  } catch (err) {
    console.error('Create ride error occurred');
    return res.status(500).json({
      success: false,
      message: 'Failed to create ride'
    });
  }
});

/**
 * POST /api/rides/schedule
 * Schedule a ride for future date/time
 * Protected route
 */
router.post('/schedule', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { pickupLocation, dropoffLocation, price, scheduledDate, scheduledTime } = req.body;

    if (!pickupLocation || !dropoffLocation) {
      return res.status(400).json({
        success: false,
        message: 'Pickup and dropoff locations are required'
      });
    }

    if (!scheduledDate || !scheduledTime) {
      return res.status(400).json({
        success: false,
        message: 'Scheduled date and time are required'
      });
    }

    // Parse and validate scheduled datetime
    const scheduledDateTime = new Date(`${scheduledDate}T${scheduledTime}`);
    const now = new Date();

    if (scheduledDateTime <= now) {
      return res.status(400).json({
        success: false,
        message: 'Scheduled time must be in the future'
      });
    }

    const db = req.app.locals.db;
    const rideModel = new Ride(db);

    const ride = await rideModel.create({
      user: userId,
      pickupLocation,
      dropoffLocation,
      price: price || 0,
      status: 'scheduled',
      date: scheduledDateTime
    });

    return res.status(201).json({
      success: true,
      message: 'Ride scheduled successfully',
      ride: {
        _id: ride._id.toString(),
        pickupLocation: ride.pickupLocation,
        dropoffLocation: ride.dropoffLocation,
        status: ride.status,
        price: ride.price,
        date: ride.date,
        scheduledFor: scheduledDateTime,
        createdAt: ride.createdAt
      }
    });
  } catch (err) {
    console.error('Schedule ride error occurred:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to schedule ride'
    });
  }
});

export default router;
