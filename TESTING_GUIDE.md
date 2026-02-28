# Backend API Testing Guide

## Prerequisites
- MongoDB connection working
- Backend server running on http://localhost:5000
- JWT_SECRET configured in .env

## Authentication Endpoints

### 1. Register User
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1b2c3d4e5f6a7b8c9d0e1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

### 2. Login User
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1b2c3d4e5f6a7b8c9d0e1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

## Protected User Endpoints

### 3. Get Current User Profile
**GET** `/api/users/me`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "65f1b2c3d4e5f6a7b8c9d0e1",
    "id": "65f1b2c3d4e5f6a7b8c9d0e1",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Access denied. No token provided"
}
```

---

## Protected Ride Endpoints

### 4. Get User's Rides
**GET** `/api/rides/my`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "count": 2,
  "rides": [
    {
      "_id": "65f1b2c3d4e5f6a7b8c9d0e2",
      "user": "65f1b2c3d4e5f6a7b8c9d0e1",
      "pickupLocation": "Downtown Bar & Grill",
      "dropoffLocation": "123 Oak Street",
      "status": "completed",
      "price": 450,
      "createdAt": "2024-01-20T23:45:00.000Z",
      "updatedAt": "2024-01-20T23:45:00.000Z"
    },
    {
      "_id": "65f1b2c3d4e5f6a7b8c9d0e3",
      "user": "65f1b2c3d4e5f6a7b8c9d0e1",
      "pickupLocation": "Sky Bar Lounge",
      "dropoffLocation": "456 Elm Avenue",
      "status": "accepted",
      "price": 380,
      "createdAt": "2024-01-18T22:30:00.000Z",
      "updatedAt": "2024-01-18T22:30:00.000Z"
    }
  ]
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Access denied. No token provided"
}
```

---

### 5. Create New Ride
**POST** `/api/rides`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "pickupLocation": "The Grand Hotel",
  "dropoffLocation": "742 Evergreen Terrace",
  "price": 520
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Ride created successfully",
  "ride": {
    "_id": "65f1b2c3d4e5f6a7b8c9d0e4",
    "user": "65f1b2c3d4e5f6a7b8c9d0e1",
    "pickupLocation": "The Grand Hotel",
    "dropoffLocation": "742 Evergreen Terrace",
    "status": "pending",
    "price": 520,
    "createdAt": "2024-01-21T20:15:00.000Z",
    "updatedAt": "2024-01-21T20:15:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Missing required fields"
}
```

---

## Testing Workflow in Thunder Client

### Step 1: Register a New User
1. Open Thunder Client in VS Code
2. Create new request → POST
3. URL: `http://localhost:5000/api/auth/register`
4. Body (JSON):
```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "test1234"
}
```
5. Send request
6. **Copy the token from response**

---

### Step 2: Login (Alternative to Register)
1. POST to `http://localhost:5000/api/auth/login`
2. Body:
```json
{
  "email": "testuser@example.com",
  "password": "test1234"
}
```
3. **Copy the token from response**

---

### Step 3: Get User Profile
1. Create new request → GET
2. URL: `http://localhost:5000/api/users/me`
3. Headers:
   - Key: `Authorization`
   - Value: `Bearer <paste_your_token_here>`
4. Send request
5. Should return your user profile

---

### Step 4: Create a Ride
1. Create new request → POST
2. URL: `http://localhost:5000/api/rides`
3. Headers:
   - Key: `Authorization`
   - Value: `Bearer <paste_your_token_here>`
   - Key: `Content-Type`
   - Value: `application/json`
4. Body:
```json
{
  "pickupLocation": "Downtown Bar & Grill",
  "dropoffLocation": "123 Oak Street",
  "price": 450
}
```
5. Send request
6. Should return created ride

---

### Step 5: Get User's Rides
1. Create new request → GET
2. URL: `http://localhost:5000/api/rides/my`
3. Headers:
   - Key: `Authorization`
   - Value: `Bearer <paste_your_token_here>`
4. Send request
5. Should return array of rides

---

## Common Errors and Solutions

### Error: "Access denied. No token provided"
**Solution:** Add Authorization header with format: `Bearer <your_token>`

### Error: "Invalid or expired token"
**Solution:** Login again to get a fresh token (tokens expire after 7 days)

### Error: "Invalid credentials"
**Solution:** Check email/password are correct

### Error: "Email already exists"
**Solution:** Use a different email or login with existing account

### Error: "User not found"
**Solution:** Register first before trying to login

---

## Frontend Testing (After Backend Works)

### 1. Test Registration
- Navigate to http://localhost:5173
- Click "Sign Up"
- Fill in name, email, password
- Should redirect to dashboard after successful registration

### 2. Test Login
- Navigate to auth page
- Click "Login"
- Enter email and password
- Should see your name in the top-right profile dropdown

### 3. Test Dashboard Data Loading
- After login, dashboard should show:
  - Your name instead of "Alex Thompson"
  - Your email in profile dropdown
  - Empty "No Driver Sessions Yet" if you have no rides
  - Ride cards with your actual rides if you created any

### 4. Test Ride Creation
- Enter pickup location (type at least 3 characters to see suggestions)
- Select a location from dropdown
- Enter drop-off location
- Select location from dropdown
- Should see estimated time and fare
- Click "Hire Driver Now"
- Should see success alert
- Should see new ride appear in Driver Sessions section

### 5. Test Logout
- Click on your profile in top-right
- Click "Sign Out"
- Should redirect to landing page
- Token should be removed from localStorage

---

## Database Verification (MongoDB)

### Check Users Collection
```javascript
use test
db.users.find({}).pretty()
```

### Check Rides Collection
```javascript
db.rides.find({}).pretty()
```

### Check Indexes
```javascript
db.users.getIndexes()
db.rides.getIndexes()
```

Expected indexes:
- users: `_id`, `email_1` (unique)
- rides: `_id`, `user_1`, `createdAt_-1`

---

## Sample Test Data

### Multiple Rides for Testing
```json
[
  {
    "pickupLocation": "Downtown Bar & Grill",
    "dropoffLocation": "123 Oak Street",
    "price": 450
  },
  {
    "pickupLocation": "Sky Bar Lounge",
    "dropoffLocation": "456 Elm Avenue",
    "price": 380
  },
  {
    "pickupLocation": "The Grand Hotel",
    "dropoffLocation": "742 Evergreen Terrace",
    "price": 520
  }
]
```

Create each ride separately using POST /api/rides endpoint.
