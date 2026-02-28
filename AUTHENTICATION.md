# Authentication System - Production Ready

## Overview
This backend now includes a complete production-ready authentication system using:
- **bcryptjs** - Password hashing and verification
- **JWT (jsonwebtoken)** - Token-based authentication
- **MongoDB** - User data persistence
- **Clean folder structure** - Organized models, controllers, routes, and middleware

## Folder Structure

```
src/backend/
├── models/
│   └── User.js                 # User model with bcrypt password handling
├── controllers/
│   └── authController.js       # Authentication logic (register, login, profile)
├── routes/
│   ├── authRoutes.js           # Auth endpoints (/api/auth/*)
│   └── rideRoutes.js           # Existing ride routes
├── middleware/
│   └── verifyToken.js          # JWT token verification middleware
├── db.js                       # MongoDB connection (unchanged)
└── server.js                   # Main server (updated with auth routes)
```

## API Endpoints

### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "passwordConfirm": "securePassword123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Get User Profile (Protected)
```
GET /api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response (200):
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-02-11T10:30:00.000Z"
  }
}
```

## Environment Variables

Add these to your `.env` file:

```
# JWT Secret Key (IMPORTANT: Change in production!)
JWT_SECRET=your-super-secret-key-change-in-production-12345

# Other variables (already configured)
MONGO_URI=your_mongodb_uri
PORT=5000
```

## Features

✅ **User Registration**
- Email validation
- Password confirmation check
- Minimum 6 character password requirement
- Duplicate email prevention
- bcrypt password hashing (10 rounds)

✅ **User Login**
- Email/password validation
- Secure password comparison using bcrypt
- JWT token generation (expires in 7 days)

✅ **Protected Routes**
- JWT middleware for token verification
- Bearer token extraction from Authorization header
- User ID attachment to request

✅ **Production Security**
- Passwords hashed with bcryptjs
- Unique email index on database
- JWT token validation
- Proper error handling
- No sensitive data in responses

## Usage in Frontend

```javascript
// Register
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'securePassword123',
    passwordConfirm: 'securePassword123'
  })
});

const data = await response.json();
localStorage.setItem('token', data.token);

// Login
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'securePassword123'
  })
});

const data = await response.json();
localStorage.setItem('token', data.token);

// Protected request (Get Profile)
const response = await fetch('http://localhost:5000/api/auth/profile', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
});

const userData = await response.json();
```

## Security Considerations

1. **JWT_SECRET**: Change the default JWT secret in production
2. **HTTPS**: Always use HTTPS in production
3. **Token Storage**: Store tokens securely (HttpOnly cookies recommended)
4. **Password Policy**: Consider enforcing stronger passwords
5. **Rate Limiting**: Add rate limiting to prevent brute force attacks
6. **Email Verification**: Consider adding email verification for new accounts

## Error Handling

All errors return appropriate HTTP status codes:
- `400` - Bad request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `409` - Conflict (email already registered)
- `500` - Server error

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (bcrypt hashed),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## No UI Changes

✅ All frontend code remains unchanged
✅ Existing ride routes work as before
✅ MongoDB connection logic untouched
✅ Clean separation of concerns

---

Built with production-ready standards.
