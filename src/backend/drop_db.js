import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootEnv = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: rootEnv });

const uri = process.env.MONGO_URI;
const DB_TO_DROP = 'sample_mflix';

if (!uri) {
  console.error('MONGO_URI not set in .env');
  process.exit(1);
}

async function dropDatabase() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log(`Connected to MongoDB — dropping database '${DB_TO_DROP}'`);
    const db = client.db(DB_TO_DROP);
    const info = await db.listCollections().toArray();
    console.log(`Collections in ${DB_TO_DROP}:`, info.map(c=>c.name));
    const res = await db.dropDatabase();
    if (res) {
      console.log(`✅ Database '${DB_TO_DROP}' dropped successfully.`);
    } else {
      console.log(`ℹ️ Database '${DB_TO_DROP}' reported as not dropped (may not exist or already empty).`);
    }
  } catch (err) {
    console.error('Failed to drop database:', err.message || err);
  } finally {
    await client.close();
  }
}

// run
(async () => {
  await dropDatabase();
})();
