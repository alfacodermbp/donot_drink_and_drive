# Authentication System - Quick Start Guide

## What Was Added

A complete production-ready authentication system with:
- User registration and login
- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes middleware
- Clean folder structure

## Files Created

```
src/backend/
├── models/User.js                    (NEW)
├── controllers/authController.js     (NEW)
├── middleware/verifyToken.js         (NEW)
└── routes/authRoutes.js              (NEW)

AUTHENTICATION.md                      (NEW - Full documentation)
```

## What Changed

✅ **server.js** - Added auth routes import and initialization
✅ **package.json** - Dependencies already included (bcryptjs, jsonwebtoken)

## Setup Steps

### 1. Ensure .env has JWT_SECRET

```bash
# Open .env and add/update:
JWT_SECRET=your-super-secret-key-change-in-production-12345
```

### 2. Start Backend Server

```bash
npm run backend
```

You should see:
```
✅ MongoDB Connected Successfully
✅ User indexes created
🚀 Server running on port 5000
```

### 3. Test the API

#### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Copy the `token` from response.

#### Get Profile (Protected Route)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Using in Frontend

The frontend can now use these endpoints:

```javascript
// Example: Register user
const registerUser = async (name, email, password) => {
  const res = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, passwordConfirm: password })
  });
  const data = await res.json();
  if (data.token) {
    localStorage.setItem('authToken', data.token);
    return data.user;
  }
  throw new Error(data.message);
};

// Example: Login user
const loginUser = async (email, password) => {
  const res = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (data.token) {
    localStorage.setItem('authToken', data.token);
    return data.user;
  }
  throw new Error(data.message);
};

// Example: Get authenticated user profile
const getProfile = async () => {
  const token = localStorage.getItem('authToken');
  const res = await fetch('http://localhost:5000/api/auth/profile', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return await res.json();
};
```

## Key Features

✅ Password hashing with bcryptjs
✅ JWT token authentication (7 days expiry)
✅ Email uniqueness enforcement
✅ Token verification middleware
✅ Proper error handling
✅ Production-ready code structure

## No UI Changes

All existing features work unchanged:
- Landing page
- User dashboard
- Driver dashboard
- Ride routes
- Emergency callout banner
- Pricing section

## Next Steps

1. **Update AuthPage.tsx** to connect the UI to these new endpoints
2. **Add token storage** in localStorage/sessionStorage
3. **Add protected navigation** based on authentication state
4. **Update API calls** to include Authorization header

## Support

For detailed endpoint documentation, see: `AUTHENTICATION.md`

Questions? Check the code:
- Register/Login logic: `src/backend/controllers/authController.js`
- Token verification: `src/backend/middleware/verifyToken.js`
- User model: `src/backend/models/User.js`
