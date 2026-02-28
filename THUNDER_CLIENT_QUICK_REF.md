# ⚡ Thunder Client Quick Reference Card

## 🚨 BEFORE EVERY REQUEST - Check This!

```powershell
# Is backend running?
netstat -ano | findstr :5000
# Should show: TCP 0.0.0.0:5000 ... LISTENING

# Is it healthy?
Invoke-WebRequest http://localhost:5000/health
# Should return: {"status":"ok","mongodb":"connected"}
```

If either fails → Start backend: `node server.js`

---

## 📝 Thunder Client Request Template

### Basic Request Structure
```
Method: [GET/POST/PUT/DELETE]
URL: http://localhost:5000/api/[endpoint]

Headers:
  Content-Type: application/json
  Authorization: Bearer [token] (if auth required)

Body (for POST/PUT):
{
  "key": "value"
}
```

---

## 🎯 Most Common Endpoints

### 1️⃣ Register (No Auth)
```
POST http://localhost:5000/api/auth/register

Headers:
  Content-Type: application/json

Body:
{
  "name": "Test User",
  "email": "test@test.com",
  "password": "password123",
  "passwordConfirm": "password123"
}

✅ Success: 201 Created + token
❌ Error: 400 Bad Request / 409 Conflict
```

### 2️⃣ Login (No Auth)
```
POST http://localhost:5000/api/auth/login

Headers:
  Content-Type: application/json

Body:
{
  "email": "test@test.com",
  "password": "password123"
}

✅ Success: 200 OK + token
❌ Error: 401 Unauthorized / 400 Bad Request
```

### 3️⃣ Get Profile (Auth Required)
```
GET http://localhost:5000/api/auth/profile

Headers:
  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

✅ Success: 200 OK + user data
❌ Error: 401 Unauthorized
```

---

## 🔑 How to Use Auth Token

### Step 1: Login to get token
```
POST http://localhost:5000/api/auth/login
Body: { "email": "test@test.com", "password": "password123" }
```

### Step 2: Copy token from response
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NzM...",
  "user": { ... }
}
```

### Step 3: Add to Headers in Thunder Client
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
                ↑
            (include "Bearer ")
```

---

## ❌ Error Codes Explained

| Code | Meaning | Common Cause |
|------|---------|--------------|
| 200 | ✅ Success | Request worked |
| 201 | ✅ Created | Resource created successfully |
| 400 | ❌ Bad Request | Invalid JSON or missing required fields |
| 401 | ❌ Unauthorized | Missing/invalid token |
| 404 | ❌ Not Found | Wrong URL (check /api/ prefix) |
| 409 | ❌ Conflict | Email already exists |
| 500 | ❌ Server Error | Check server terminal for crash |

---

## 🔍 Troubleshooting Flowchart

```
Thunder Client request fails
        ↓
Is server running? (netstat -ano | findstr :5000)
   NO → Start server: node server.js
   YES ↓
        ↓
Is health check OK? (GET /health)
   NO → Check MongoDB connection in .env
   YES ↓
        ↓
Is URL correct? (http://localhost:5000/api/...)
   NO → Fix URL
   YES ↓
        ↓
Headers correct? (Content-Type: application/json)
   NO → Add header
   YES ↓
        ↓
Need auth? (Protected endpoint)
   YES → Add: Authorization: Bearer [token]
   NO ↓
        ↓
Check server terminal for error messages
```

---

## 💡 Pro Tips

### ✅ DO:
- Use `http://localhost:5000` (not https)
- Include `/api/` in path: `/api/auth/login`
- Add `Content-Type: application/json` header
- Include "Bearer " before token
- Watch server terminal for errors
- Test `/health` endpoint first

### ❌ DON'T:
- Use wrong port (5173 is frontend)
- Forget `/api/` prefix
- Miss Content-Type header
- Forget "Bearer " in Authorization
- Test without starting server
- Ignore server terminal errors

---

## 🚀 Quick Test Sequence

```
1. Start server:
   node server.js

2. Test health:
   GET http://localhost:5000/health
   ✅ Should return: {"status":"ok","mongodb":"connected"}

3. Register user:
   POST http://localhost:5000/api/auth/register
   Body: {"name":"Test","email":"test@test.com","password":"pass123","passwordConfirm":"pass123"}
   ✅ Should return: 201 with token

4. Login:
   POST http://localhost:5000/api/auth/login
   Body: {"email":"test@test.com","password":"pass123"}
   ✅ Should return: 200 with token

5. Get profile (use token from step 4):
   GET http://localhost:5000/api/auth/profile
   Headers: Authorization: Bearer [TOKEN]
   ✅ Should return: 200 with user data
```

---

## 📱 Save This Checklist

**Before reporting "Thunder Client not working":**

- [ ] Backend server is running (`node server.js`)
- [ ] Health check passes (`GET /health`)
- [ ] URL is `http://localhost:5000/api/...`
- [ ] Content-Type header is set to `application/json`
- [ ] Authorization header includes "Bearer " + token (if auth required)
- [ ] Server terminal shows no errors
- [ ] Request body is valid JSON

**If all checked and still failing:**
- Check server terminal for specific error
- Try restarting server
- Check MongoDB connection in `.env`
- Verify endpoint exists in server.js

---

## 🎯 Most Common Issue

**90% of Thunder Client connection errors are:**

1. ❌ **Backend not running**
   - Fix: `node server.js`

2. ❌ **Wrong URL** 
   - Fix: Use `http://localhost:5000/api/...`

3. ❌ **Missing Content-Type header**
   - Fix: Add `Content-Type: application/json`

**Always check these 3 first!** 🎉

---

**Need more help?** See [THUNDER_CLIENT_SETUP.md](THUNDER_CLIENT_SETUP.md) for detailed troubleshooting.
