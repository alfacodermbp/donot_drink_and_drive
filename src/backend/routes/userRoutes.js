import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { User } from '../models/User.js';

const router = express.Router();

/**
 * GET /api/users/me
 * Get current logged-in user profile
 * Protected route - requires JWT token
 */
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    // Find user by ID
    const user = await req.app.locals.db.collection('users').findOne({ 
      _id: new (await import('mongodb')).ObjectId(userId) 
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Return user data (no password)
    return res.status(200).json({
      success: true,
      user: {
        _id: user._id.toString(),
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    });
  } catch (err) {
    console.error('Get profile error occurred');
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve user profile'
    });
  }
});

export default router;
