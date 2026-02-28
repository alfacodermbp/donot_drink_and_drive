# 🌩️ Thunder Client - Setup & Troubleshooting Guide

## ✅ Quick Checklist - Why You Get Errors

Before making requests, verify:

1. ✅ **Backend Server is Running**
   ```powershell
   netstat -ano | findstr :5000
   ```
   Should show: `TCP    0.0.0.0:5000           0.0.0.0:0              LISTENING`

2. ✅ **Server is Healthy**
   ```
   GET http://localhost:5000/health
   ```
   Should return: `{"status":"ok","mongodb":"connected"}`

3. ✅ **Correct Base URL**
   - Use: `http://localhost:5000` (NOT https)
   - Use: `http://localhost:5000` (NOT 127.0.0.1)

4. ✅ **Correct Headers**
   - Content-Type: `application/json`
   - Authorization: `Bearer YOUR_TOKEN_HERE` (for protected routes)

---

## 🔧 Common Issues & Solutions

### ❌ Issue 1: "Connection Refused" or "ECONNREFUSED"

**Problem:** Backend server is not running

**Solution:**
```powershell
# Start the backend server
node server.js

# Or with auto-reload
npm run backend
```

**Verify:**
```powershell
# Check if port 5000 is in use
netstat -ano | findstr :5000
```

---

### ❌ Issue 2: "Cannot POST/GET" or 404 Not Found

**Problem:** Wrong endpoint URL

**Correct URLs:**
```
✅ http://localhost:5000/api/auth/register
✅ http://localhost:5000/api/auth/login
✅ http://localhost:5000/api/rides
✅ http://localhost:5000/api/payment/add-card

❌ http://localhost:5000/auth/register (missing /api)
❌ http://localhost:5173/api/auth/login (wrong port - that's frontend)
```

---

### ❌ Issue 3: Request Body is Empty `{}`

**Problem:** Missing or wrong Content-Type header

**Solution in Thunder Client:**
1. Click on **Headers** tab
2. Add header:
   - **Key:** `Content-Type`
   - **Value:** `application/json`

**OR** Use Body → JSON (automatically sets Content-Type)

---

### ❌ Issue 4: "Unauthorized" or "Token required"

**Problem:** Protected endpoint needs authentication token

**Solution:**
1. First login to get token:
   ```
   POST http://localhost:5000/api/auth/login
   Body: {"email": "test@test.com", "password": "password123"}
   ```

2. Copy the token from response

3. Add to Headers:
   - **Key:** `Authorization`
   - **Value:** `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   
   (Include "Bearer " before the token!)

---

### ❌ Issue 5: Server Crashes or Restarts

**Problem:** Code error or database connection issue

**Check Server Terminal for Errors:**
- Look for red error messages
- Check MongoDB connection status
- Verify `.env` file is present

**Common fixes:**
```powershell
# Restart server
node server.js

# Check MongoDB connection
# Verify MONGO_URI in .env file
```

---

### ❌ Issue 6: Intermittent Failures

**Problem:** Server might be stopping after requests

**Solution:**
Look at the server.js file - the server might have exit handlers enabled.
Keep the server terminal open and watch for:
- Uncaught exceptions
- Unhandled promise rejections
- MongoDB disconnection

---

## 🎯 Step-by-Step: Thunder Client Setup

### 1. Install Thunder Client
- Open VS Code Extensions (Ctrl+Shift+X)
- Search "Thunder Client"
- Install it

### 2. Create New Request
1. Click Thunder Client icon in sidebar
2. Click "New Request"
3. Name it (e.g., "Register User")

### 3. Configure Request

**For Registration:**
```
Method: POST
URL: http://localhost:5000/api/auth/register

Headers:
Content-Type: application/json

Body (JSON):
{
  "name": "Test User",
  "email": "test@test.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

### 4. Send Request
- Click "Send" button
- Check Response section below

---

## 📋 Thunder Client Collections

### Create a Collection (Recommended)

1. Click "Collections" in Thunder Client
2. Click "New Collection"
3. Name it "SafeRide API"
4. Add environment variable:
   - Name: `baseUrl`
   - Value: `http://localhost:5000`

5. Use in requests: `{{baseUrl}}/api/auth/login`

---

## 🧪 Test All Endpoints

### 1. Health Check (No Auth Required)
```
GET http://localhost:5000/health
```
**Expected:** `{"status":"ok","mongodb":"connected"}`

---

### 2. Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "passwordConfirm": "Password123"
}
```

**Expected:** Status 201, returns token and user object

---

### 3. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

**Expected:** Status 200, returns token and user object

---

### 4. Get Profile (Auth Required)
```
GET http://localhost:5000/api/auth/profile
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected:** Status 200, returns user profile

---

### 5. Get All Rides (Auth Required)
```
GET http://localhost:5000/api/rides
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected:** Status 200, returns array of rides

---

### 6. Add Payment Card (Auth Required)
```
POST http://localhost:5000/api/payment/add-card
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "token": "tok_visa",
  "cardDetails": {
    "brand": "Visa",
    "last4": "4242",
    "expMonth": 12,
    "expYear": 2025
  }
}
```

---

## 🔍 Debugging Tips

### 1. Check Server Logs
Always watch the server terminal when sending requests. You should see:
```
📥 POST /api/auth/login
Headers: application/json
Body: { email: 'test@test.com', password: '...' }
```

### 2. Use Test Endpoint
```
GET http://localhost:5000/api/test
```
This writes to database and confirms everything is working.

### 3. Check Response Status
- **200-299:** Success ✅
- **400-499:** Client error (bad request, unauthorized) ⚠️
- **500-599:** Server error (check server logs) ❌

### 4. Common Status Codes
- **200:** OK - Request succeeded
- **201:** Created - Resource created successfully
- **400:** Bad Request - Invalid data sent
- **401:** Unauthorized - Missing/invalid token
- **404:** Not Found - Wrong endpoint URL
- **409:** Conflict - Resource already exists (duplicate email)
- **500:** Internal Server Error - Server crash/bug

---

## 💡 Pro Tips

### Save Tokens Automatically
1. In Thunder Client Collections, create environment
2. Add variable: `authToken`
3. After login, use Tests tab:
   ```javascript
   var response = tc.response.json;
   tc.setVar("authToken", response.token);
   ```
4. Use in headers: `Bearer {{authToken}}`

### Create Request Chain
1. Login → Auto-save token
2. Get Profile → Uses saved token
3. Create Ride → Uses saved token

### Quick Checks
```powershell
# Is server running?
netstat -ano | findstr :5000

# Test health
Invoke-WebRequest -Uri "http://localhost:5000/health"

# Restart server
# Ctrl+C in server terminal, then:
node server.js
```

---

## 📞 Still Having Issues?

### Check These:

1. **Server Terminal Shows Errors?**
   - Read the error message carefully
   - Look for MongoDB connection issues
   - Check for missing environment variables

2. **No Response at All?**
   - Server might not be running
   - Wrong URL (check http vs https)
   - Firewall blocking port 5000

3. **Empty Response Body?**
   - Check server logs
   - Server might have crashed
   - Check database connection

4. **Inconsistent Behavior?**
   - Use `npm run backend` for auto-reload
   - Clear Thunder Client cache
   - Restart VS Code

---

## ✅ Quick Reference

**Always ensure before testing:**
```powershell
# 1. Server is running
node server.js

# 2. Server is healthy
Invoke-WebRequest -Uri "http://localhost:5000/health"

# 3. Use correct URL format
http://localhost:5000/api/auth/login
      ↓                ↓         ↓
    protocol      port (5000)  path
```

**Thunder Client Headers for JSON:**
```
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🎯 Summary

**Most common Thunder Client errors are caused by:**
1. ❌ Backend server not running
2. ❌ Wrong URL or missing `/api/` prefix  
3. ❌ Missing `Content-Type: application/json` header
4. ❌ Missing or malformed `Authorization` header
5. ❌ Server crashed (check terminal for errors)

**Solution:** Always verify server is running and healthy first! 🚀
