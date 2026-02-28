import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootEnv = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: rootEnv });

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('MONGO_URI not set in .env');
  process.exit(1);
}

async function listDatabases() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');
    const admin = client.db().admin();
    const { databases } = await admin.listDatabases();
    console.log('Databases:');
    for (const dbInfo of databases) {
      console.log(`- ${dbInfo.name} (sizeOnDisk=${dbInfo.sizeOnDisk})`);
      const db = client.db(dbInfo.name);
      try {
        const cols = await db.listCollections().toArray();
        if (cols.length === 0) {
          console.log('  (no collections)');
        } else {
          for (const c of cols) {
            console.log(`  - ${c.name}`);
          }
        }
      } catch (e) {
        console.error('  Could not list collections for', dbInfo.name, e.message || e);
      }
    }
  } catch (err) {
    console.error('❌ MongoDB Connection Failed:', err.message || err);
  } finally {
    await client.close();
  }
}

listDatabases();
