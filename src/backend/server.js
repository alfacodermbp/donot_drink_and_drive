// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('Backend is running...');
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, getClient, getDb, close } from "./db.js";
import rideRoutes from './routes/rideRoutes.js';
import createAuthRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import { User } from './models/User.js';
import { Ride } from './models/Ride.js';
import { Payment } from './models/Payment.js';
import { SavedCard } from './models/SavedCard.js';

// Load .env from project root so running `node server.js` from `src/backend` still works
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootEnv = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: rootEnv });

const app = express();
app.use(cors());
app.use(express.json());

// Debug middleware - Log all incoming requests
app.use((req, res, next) => {
  console.log(`\n📥 ${req.method} ${req.path}`);
  console.log('Headers:', req.headers['content-type']);
  console.log('Body:', req.body);
  next();
});

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// Test endpoint to verify body parsing
app.post('/api/test-body', (req, res) => {
  console.log('Test endpoint - req.body:', req.body);
  res.json({
    success: true,
    receivedBody: req.body,
    bodyKeys: Object.keys(req.body),
    message: 'Body parsing is working'
  });
});

app.get('/health', async (req, res) => {
  try {
    const client = getClient();
    if (!client) return res.json({ status: 'error', mongodb: 'disconnected' });
    try {
      await client.db().command({ ping: 1 });
      return res.json({ status: 'ok', mongodb: 'connected' });
    } catch (err) {
      return res.json({ status: 'error', mongodb: 'disconnected' });
    }
  } catch (e) {
    return res.status(500).json({ status: 'error', mongodb: 'disconnected' });
  }
});

// Declare server variable at top level
let server;

// Initialize database connection and routes
(async () => {
  try {
    // Connect to MongoDB first
    await connectDB();
    
    const client = getClient();
    if (client) {
      const db = client.db('test');
      
      // Store db in app.locals for route access
      app.locals.db = db;
      
      // Initialize indexes
      const userModel = new User(db);
      await userModel.createIndexes();
      console.log('✅ User indexes created');
      
      const rideModel = new Ride(db);
      await rideModel.createIndexes();
      console.log('✅ Ride indexes created');
      
      const paymentModel = new Payment(db);
      await paymentModel.createIndexes();
      console.log('✅ Payment indexes created');
      
      const savedCardModel = new SavedCard(db);
      await savedCardModel.createIndexes();
      console.log('✅ SavedCard indexes created');
      
      // Setup routes AFTER database is connected
      app.use('/api/rides', rideRoutes);
      app.use('/api/auth', createAuthRoutes(db));
      app.use('/api/users', userRoutes);
      app.use('/api/payment', paymentRoutes);
      
      console.log('✅ All routes initialized');
      
      // Start server AFTER database is connected and routes are initialized
      const PORT = process.env.PORT || 5000;
      server = app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📡 Ready to accept connections...`);
      });

      // Handle server errors
      server.on('error', (err) => {
        console.error('❌ Server error:', err);
        process.exit(1);
      });
    } else {
      throw new Error('MongoDB client not initialized');
    }
  } catch (err) {
    console.error('❌ Initialization error:', err.message);
    console.error('Stack:', err.stack);
    process.exit(1);
  }
})();

// Test route: insert a ping document and return all documents
app.get('/api/test', async (req, res) => {
  try {
    const client = getClient();
    if (!client) return res.status(500).json({ success: false, message: 'Mongo client not connected' });

    const db = client.db('test');
    const col = db.collection('ping');

    await col.insertOne({ message: 'Server is working', createdAt: new Date() });
    const docs = await col.find().sort({ _id: 1 }).toArray();

    return res.status(200).json({ success: true, data: docs });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Graceful shutdown: close Mongo client on exit
async function shutdown(code = 0) {
  try {
    console.log('🛑 Shutting down server...');
    server.close();
    await close();
  } catch (e) {
    console.error('Error during shutdown', e.message || e);
  } finally {
    process.exit(code);
  }
}

// For production, you can manually stop the server with Ctrl+C
// Handlers disabled temporarily to allow requests
// process.on('SIGINT', () => shutdown(0));
// process.on('SIGTERM', () => shutdown(0));
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception (logged):', err && (err.stack || err));
  // don't exit the process automatically; allow manual restart if needed
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason && (reason.stack || reason));
  // log and continue; a future enhancement can trigger alerts or shutdown
});

