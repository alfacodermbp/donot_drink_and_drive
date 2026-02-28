import { connectDB, getClient, close } from './db.js';

async function checkDatabaseData() {
  try {
    console.log('🔍 Connecting to MongoDB Atlas...');
    await connectDB();
    
    const client = getClient();
    const db = client.db('test');
    
    // Check users collection
    console.log('\n📊 Users Collection:');
    console.log('='.repeat(60));
    
    const users = await db.collection('users').find({}).toArray();
    
    if (users.length === 0) {
      console.log('❌ No users found in database');
    } else {
      console.log(`✅ Found ${users.length} user(s):\n`);
      
      users.forEach((user, index) => {
        console.log(`User ${index + 1}:`);
        console.log(`  ID: ${user._id}`);
        console.log(`  Name: ${user.name}`);
        console.log(`  Email: ${user.email}`);
        console.log(`  Password Hash: ${user.password.substring(0, 20)}...`);
        console.log(`  Active: ${user.isActive}`);
        console.log(`  Created: ${user.createdAt}`);
        console.log(`  Updated: ${user.updatedAt}`);
        console.log('');
      });
    }
    
    // Check indexes
    console.log('📋 Indexes on users collection:');
    console.log('='.repeat(60));
    const indexes = await db.collection('users').listIndexes().toArray();
    indexes.forEach(idx => {
      console.log(`  - ${idx.name}: ${JSON.stringify(idx.key)}`);
      if (idx.unique) console.log(`    (unique: true)`);
    });
    
    // Database statistics
    console.log('\n📈 Database Statistics:');
    console.log('='.repeat(60));
    const stats = await db.collection('users').stats();
    console.log(`  Total documents: ${stats.count}`);
    console.log(`  Storage size: ${(stats.storageSize / 1024).toFixed(2)} KB`);
    console.log(`  Total indexes: ${stats.nindexes}`);
    
    console.log('\n✅ Database check complete!');
    
  } catch (err) {
    console.error('❌ Error checking database:', err.message);
    console.error(err);
  } finally {
    await close();
    console.log('\n🔌 Connection closed');
    process.exit(0);
  }
}

checkDatabaseData();
