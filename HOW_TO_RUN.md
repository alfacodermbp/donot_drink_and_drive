# 🚗 SafeRide - How to Run

## ✅ System Status

**All systems are connected and working!**

- ✅ Backend Server: Running on http://localhost:5000
- ✅ Frontend App: Running on http://localhost:5173
- ✅ MongoDB: Connected successfully
- ✅ All routes initialized

---

## 🚀 Quick Start

### Option 1: Use the Start Script (Recommended)
```powershell
.\start-servers.ps1
```
This will open two PowerShell windows:
- One for the backend server
- One for the frontend server

### Option 2: Manual Start

**Terminal 1 - Backend:**
```powershell
node server.js
```

**Terminal 2 - Frontend:**
```powershell
npm run alfa
# or
npm run dev
```

---

## 🔗 Access URLs

- **Frontend Application:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/health

---

## 📋 Available Scripts

```json
{
  "dev": "vite",              // Start frontend (alias for alfa)
  "alfa": "vite",             // Start frontend
  "build": "vite build",      // Build for production
  "backend": "nodemon src/backend/server.js",  // Start backend with auto-reload
  "start": "node server.js"   // Start backend (production)
}
```

---

## 🗄️ Database

**MongoDB Atlas** is configured and connected:
- Database: `test`
- Collections: `users`, `rides`, `payments`, `savedcards`
- All indexes created automatically

---

## 🔧 Environment Variables

The `.env` file is already configured with:
- ✅ MongoDB connection string
- ✅ JWT secret
- ✅ Stripe API keys (test mode)
- ✅ Port configuration

---

## 🧪 Testing the API

### Health Check
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/health"
# Response: {"status":"ok","mongodb":"connected"}
```

### Test Endpoint
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/test"
```

---

## 📱 Features Available

### For Users:
1. Register/Login
2. Request rides
3. Add/manage payment cards
4. View ride history
5. Make payments

### For Drivers:
1. Register/Login as driver
2. View available rides
3. Accept/complete rides
4. View earnings

---

## 🛠️ Troubleshooting

### Backend won't start
```powershell
# Check if port 5000 is already in use
netstat -ano | findstr :5000

# Kill process if needed
Stop-Process -Id <PID> -Force
```

### Frontend won't start
```powershell
# Check if port 5173 is in use
netstat -ano | findstr :5173

# Clear npm cache and reinstall
npm cache clean --force
npm install
```

### Database connection issues
- Verify MongoDB Atlas credentials in `.env`
- Check internet connection
- Ensure IP whitelist in MongoDB Atlas includes your IP

---

## 📝 Development Workflow

1. **Start servers:** `.\start-servers.ps1`
2. **Open app:** Navigate to http://localhost:5173
3. **Make changes:** Frontend auto-reloads, backend requires restart (or use `npm run backend` for auto-reload)
4. **Test:** Use browser DevTools and check backend logs

---

## 🎯 Next Steps

1. Test user registration and login
2. Test ride booking flow
3. Test payment integration with Stripe test cards
4. Test driver dashboard features

---

## 📞 Support

If you encounter any issues:
1. Check both terminal windows for error messages
2. Verify `.env` file exists and is properly configured
3. Ensure MongoDB connection string is valid
4. Make sure Node.js and npm are installed

**All systems are ready to go! 🎉**
