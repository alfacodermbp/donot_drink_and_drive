import { ObjectId } from 'mongodb';
import bcryptjs from 'bcryptjs';

export class User {
  constructor(db) {
    this.collection = db.collection('users');
  }

  async createIndexes() {
    try {
      // Check if index already exists
      const indexes = await this.collection.listIndexes().toArray();
      const emailIndexExists = indexes.some(idx => idx.key.email === 1);
      
      if (!emailIndexExists) {
        await this.collection.createIndex({ email: 1 }, { unique: true });
      }
    } catch (err) {
      // Index might already exist, ignore error
      if (!err.message.includes('already exists')) {
        console.error('Error creating indexes:', err.message);
      }
    }
  }

  async create(userData) {
    const { name, email, password } = userData;

    // Validate required fields
    if (!name || !email || !password) {
      throw new Error('Name, email, and password are required');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    // Check if user already exists
    const existingUser = await this.collection.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Create user document
    const user = {
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashedPassword,
      stripeCustomerId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };

    const result = await this.collection.insertOne(user);

    return {
      id: result.insertedId.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    };
  }

  async findByEmail(email) {
    console.log('\n🔍 findByEmail() called in User model');
    console.log('   Original email:', email);
    console.log('   Lowercase email:', email.toLowerCase());
    
    const user = await this.collection.findOne({ email: email.toLowerCase() });
    
    console.log('   User found:', user ? 'YES' : 'NO');
    if (user) {
      console.log('   Found user email:', user.email);
      console.log('   Found user name:', user.name);
    }
    
    return user;
  }

  async findById(userId) {
    let objectId;
    try {
      objectId = new ObjectId(userId);
    } catch (err) {
      return null;
    }

    const user = await this.collection.findOne({ _id: objectId });
    return user;
  }

  async verifyPassword(password, hashedPassword) {
    console.log('\n🔐 verifyPassword() called in User model');
    console.log('   Plain password:', password);
    console.log('   Plain password length:', password ? password.length : 0);
    console.log('   Hashed password:', hashedPassword);
    console.log('   Hashed password length:', hashedPassword ? hashedPassword.length : 0);
    
    const result = await bcryptjs.compare(password, hashedPassword);
    
    console.log('   bcrypt.compare() result:', result);
    return result;
  }

  async update(userId, updateData) {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          ...updateData,
          updatedAt: new Date()
        }
      }
    );
    return result.modifiedCount > 0;
  }
}
