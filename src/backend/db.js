import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

// Load .env from project root so DB utilities work regardless of cwd
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootEnv = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: rootEnv });

let client = null;
let uri = process.env.MONGO_URI;

function buildFromParts() {
  const user = process.env.MONGO_USER;
  const pass = process.env.MONGO_PASS;
  const host = process.env.MONGO_HOST;
  const options = process.env.MONGO_OPTIONS || '?retryWrites=true&w=majority';
  if (user && pass && host) {
    const encUser = encodeURIComponent(user);
    const encPass = encodeURIComponent(pass);
    return `mongodb+srv://${encUser}:${encPass}@${host}/${options}`;
  }
  return null;
}

if (!uri) uri = buildFromParts();

if (!uri) {
  console.error('❌ MONGO_URI is not set. Set MONGO_URI or MONGO_USER/MONGO_PASS/MONGO_HOST in .env');
}

export async function connectDB() {
  if (!uri) throw new Error('MONGO_URI not configured');
  if (client) return client;
  client = new MongoClient(uri);
  await client.connect();
  console.log('✅ MongoDB Connected Successfully (from db.js)');
  return client;
}

export function getClient() {
  return client;
}

export function getDb(name) {
  if (!client) {
    console.warn('⚠️ getDb called before client connected');
    return null;
  }
  return client.db(name);
}

export async function ping() {
  if (!client) return false;
  try {
    await client.db().command({ ping: 1 });
    return true;
  } catch (e) {
    return false;
  }
}

export async function close() {
  if (!client) return;
  try {
    await client.close();
    client = null;
    console.log('Mongo client closed (from db.js)');
  } catch (e) {
    console.error('Error closing Mongo client', e.message || e);
  }
}
