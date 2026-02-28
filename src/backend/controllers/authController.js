import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

export class AuthController {
  constructor(db) {
    this.db = db;
    this.userModel = new User(db);
  }

  async register(req, res) {
    try {
      console.log('\n🔍 === REGISTER FUNCTION CALLED ===');
      console.log('Raw req.body:', req.body);
      console.log('Type of req.body:', typeof req.body);
      console.log('Keys in req.body:', Object.keys(req.body));
      
      const { name, email, password } = req.body;
      
      console.log('Destructured values:');
      console.log('  name:', name);
      console.log('  email:', email);
      console.log('  password:', password ? '***' : undefined);

      console.log('📝 Register request body:', { name, email, password: password ? '***' : undefined });

      // Validate input
      if (!name || !email || !password) {
        console.log('❌ Validation failed: missing fields');
        console.log('  name present:', !!name);
        console.log('  email present:', !!email);
        console.log('  password present:', !!password);
        return res.status(400).json({
          success: false,
          message: 'Please provide name, email, and password',
          debug: {
            receivedFields: Object.keys(req.body),
            name: !!name,
            email: !!email,
            password: !!password
          }
        });
      }

      if (password.length < 6) {
        console.log('❌ Validation failed: password too short');
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters'
        });
      }

      console.log('✅ Validation passed, creating user...');

      // Create user
      const user = await this.userModel.create({
        name,
        email,
        password
      });

      console.log('✅ User created successfully:', user.id);

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      console.log('✅ JWT token generated');

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    } catch (err) {
      // Log error without sensitive data
      console.error('Registration error occurred');

      // Handle duplicate email error
      if (err.code === 11000 || err.message.includes('already registered')) {
        return res.status(409).json({
          success: false,
          message: 'Email already registered'
        });
      }

      return res.status(400).json({
        success: false,
        message: err.message || 'Registration failed'
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      // DEBUG LOG 1: Incoming email
      console.log('\n🔍 === LOGIN ATTEMPT ===');
      console.log('📧 Incoming email:', email);
      console.log('🔑 Password provided:', password ? 'YES (length: ' + password.length + ')' : 'NO');
      console.log('📝 Email type:', typeof email);
      console.log('📝 Password type:', typeof password);

      // Validate input
      if (!email || !password) {
        console.log('❌ Login validation failed: missing email or password');
        return res.status(400).json({
          success: false,
          message: 'Please provide email and password'
        });
      }

      console.log('✅ Login validation passed, finding user...');

      // Find user by email
      const user = await this.userModel.findByEmail(email);

      // DEBUG LOG 2: User found or not
      if (!user) {
        console.log('❌ USER NOT FOUND for email:', email);
        console.log('   Searched email (lowercase):', email.toLowerCase());
        return res.status(400).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      console.log('✅ USER FOUND!');
      console.log('   User ID:', user._id.toString());
      console.log('   User email in DB:', user.email);
      console.log('   User name:', user.name);
      console.log('   Hashed password in DB:', user.password ? 'EXISTS (length: ' + user.password.length + ')' : 'MISSING');
      console.log('   Account active:', user.isActive);

      console.log('\n🔐 Starting password verification...');
      console.log('   Plain password length:', password.length);
      console.log('   Hashed password length:', user.password ? user.password.length : 0);

      // Verify password using bcrypt.compare()
      const isPasswordValid = await this.userModel.verifyPassword(password, user.password);

      // DEBUG LOG 3: Password match result
      console.log('🔍 PASSWORD MATCH RESULT:', isPasswordValid);
      if (!isPasswordValid) {
        console.log('❌ PASSWORD VERIFICATION FAILED');
        console.log('   Provided password:', password);
        console.log('   Hash from DB:', user.password);
        return res.status(400).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      console.log('✅ PASSWORD VERIFIED SUCCESSFULLY!');

      // Check if account is active
      if (user.isActive === false) {
        console.log('❌ Account is disabled');
        return res.status(403).json({
          success: false,
          message: 'Account is disabled'
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user._id.toString(), email: user.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      console.log('✅ JWT token generated for user:', user._id.toString());

      // Return success response with token and user data (NO PASSWORD)
      return res.status(200).json({
        success: true,
        token,
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email
        }
      });
    } catch (err) {
      // Log error without sensitive data
      console.error('❌ Login error occurred:', err.message);

      return res.status(500).json({
        success: false,
        message: 'An error occurred during login'
      });
    }
  }

  async getProfile(req, res) {
    try {
      const userId = req.userId;

      const user = await this.userModel.findById(userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      return res.status(200).json({
        success: true,
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          createdAt: user.createdAt
        }
      });
    } catch (err) {
      // Log error without sensitive data
      console.error('Profile retrieval error occurred');

      return res.status(500).json({
        success: false,
        message: 'Failed to retrieve profile'
      });
    }
  }
}
