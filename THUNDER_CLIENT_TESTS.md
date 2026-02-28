# Thunder Client - Authentication API Tests

## Overview
This document provides Thunder Client test bodies and expected responses for the authentication API endpoints.

**Base URL:** `http://localhost:5000`

---

## 1. POST /api/auth/register
**Register a new user**

### Request
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "passwordConfirm": "Password123"
}
```

### Expected Success Response (201)
```json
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

### Error Response - Missing Fields (400)
```json
{
  "success": false,
  "message": "Please provide name, email, and password"
}
```

### Error Response - Passwords Don't Match (400)
```json
{
  "success": false,
  "message": "Passwords do not match"
}
```

### Error Response - Password Too Short (400)
```json
{
  "success": false,
  "message": "Password must be at least 6 characters"
}
```

### Error Response - Email Already Registered (409)
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### Error Response - Invalid Email Format (400)
```json
{
  "success": false,
  "message": "Invalid email format"
}
```

---

## 2. POST /api/auth/login
**Login with email and password**

### Request
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### Expected Success Response (200)
```json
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

### Error Response - Missing Email/Password (400)
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```

### Error Response - Invalid Credentials (401)
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Error Response - Server Error (500)
```json
{
  "success": false,
  "message": "Login failed"
}
```

---

## 3. GET /api/auth/profile
**Get authenticated user profile (Protected Route)**

### Request Headers
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Expected Success Response (200)
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-02-12T10:30:00.000Z"
  }
}
```

### Error Response - No Token (401)
```json
{
  "success": false,
  "message": "No token provided"
}
```

### Error Response - Invalid Token (401)
```json
{
  "success": false,
  "message": "Invalid token"
}
```

### Error Response - Expired Token (401)
```json
{
  "success": false,
  "message": "Token expired"
}
```

### Error Response - User Not Found (404)
```json
{
  "success": false,
  "message": "User not found"
}
```

### Error Response - Server Error (500)
```json
{
  "success": false,
  "message": "Failed to retrieve profile"
}
```

---

## Thunder Client Requests (Copy-Paste Ready)

### 1. Register User
**Method:** POST  
**URL:** http://localhost:5000/api/auth/register  
**Body (JSON):**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "SecurePass123",
  "passwordConfirm": "SecurePass123"
}
```

### 2. Login User
**Method:** POST  
**URL:** http://localhost:5000/api/auth/login  
**Body (JSON):**
```json
{
  "email": "jane@example.com",
  "password": "SecurePass123"
}
```

### 3. Get Profile (With Token)
**Method:** GET  
**URL:** http://localhost:5000/api/auth/profile  
**Headers:**
```
Authorization: Bearer <YOUR_JWT_TOKEN_HERE>
```

---

## Test Scenarios

### Scenario 1: Complete Registration & Login Flow
1. **Register** with unique email and matching passwords
   - Expected: 201 status, token returned
2. **Login** with registered credentials
   - Expected: 200 status, token returned
3. **Get Profile** with token from login
   - Expected: 200 status, user data returned

### Scenario 2: Validation Tests
1. **Register** with password < 6 characters
   - Expected: 400 status, password length error
2. **Register** with mismatched passwords
   - Expected: 400 status, password mismatch error
3. **Register** with invalid email format
   - Expected: 400 status, email format error
4. **Register** with same email twice
   - Expected: 409 status, duplicate email error

### Scenario 3: Authentication Tests
1. **Get Profile** without token
   - Expected: 401 status, no token error
2. **Get Profile** with invalid token
   - Expected: 401 status, invalid token error
3. **Get Profile** with valid token
   - Expected: 200 status, user data returned

---

## Status Codes Reference

| Code | Meaning | Scenario |
|------|---------|----------|
| 201 | Created | Successful registration |
| 200 | OK | Successful login or profile retrieval |
| 400 | Bad Request | Missing/invalid input data |
| 401 | Unauthorized | Invalid/missing token or credentials |
| 404 | Not Found | User not found |
| 409 | Conflict | Email already registered |
| 500 | Server Error | Unexpected server error |

---

## Security Implementation Checklist

✅ **Password Hashing:** bcryptjs with 10 salt rounds  
✅ **JWT Token:** 7-day expiration, HS256 algorithm  
✅ **Email Validation:** RFC 5322 format validation  
✅ **Password Validation:** Minimum 6 characters required  
✅ **Email Uniqueness:** MongoDB unique index on email field  
✅ **Token Verification:** Bearer token extraction from Authorization header  
✅ **Error Handling:** Proper HTTP status codes for all scenarios  
✅ **Structured Responses:** Consistent JSON response format  
✅ **Environment Variables:** JWT_SECRET and MONGO_URI from .env  
✅ **Protected Routes:** JWT middleware on /profile endpoint  

---

## Next Steps

1. Start the backend: `npm run backend`
2. Use Thunder Client to test each endpoint
3. Copy the JWT token from login response
4. Use token in Authorization header for profile request
5. Test error scenarios with invalid data

