import express from 'express';
import { AuthController } from '../controllers/authController.js';
import { verifyToken } from '../middleware/verifyToken.js';

export default function createAuthRoutes(db) {
  const router = express.Router();
  const authController = new AuthController(db);

  // Register endpoint
  router.post('/register', (req, res) => {
    console.log('\n🚀 Route handler /api/auth/register hit');
    console.log('Request body in route:', req.body);
    return authController.register(req, res);
  });

  // Login endpoint
  router.post('/login', (req, res) => {
    console.log('\n🚀 Route handler /api/auth/login hit');
    console.log('Request body in route:', req.body);
    return authController.login(req, res);
  });

  // Get profile endpoint (protected)
  router.get('/profile', verifyToken, (req, res) => authController.getProfile(req, res));

  return router;
}
