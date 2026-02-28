# Quick Start Guide - Dynamic Dashboard

## 🚀 How to Run Everything

### Step 1: Start MongoDB (Already Running)
Your MongoDB Atlas connection is already configured in `.env`

### Step 2: Start Backend Server
```bash
cd "D:\MY PROJEC. DRUNK_DRIVE"
node src/backend/server.js
```

**Expected Output:**
```
✅ MongoDB Connected
✅ User indexes created
✅ Ride indexes created
✅ Server running on port 5000
```

### Step 3: Start Frontend (In a New Terminal)
```bash
cd "D:\MY PROJEC. DRUNK_DRIVE"
npm run dev
```

**Expected Output:**
```
  VITE v... ready in ... ms

  ➜  Local:   http://localhost:5173/
```

### Step 4: Open Browser
Navigate to: **http://localhost:5173**

---

## 🧪 Quick Test Flow

### 1. Register a New Account
1. Click "Get Started" or navigate to auth page
2. Click "Sign Up" tab
3. Fill in:
   - Name: John Doe
   - Email: john@test.com
   - Password: test1234
4. Click "Create Account"
5. **You should be redirected to dashboard**
6. **Check:** Top-right should show "John Doe" (not "Alex Thompson")

### 2. Verify Profile Dropdown
1. Click on your name in top-right corner
2. **Check:** Dropdown should show:
   - Name: John Doe
   - Email: john@test.com
3. Don't click logout yet!

### 3. Create Your First Ride
1. In "Pickup Location" field, type: `downtown`
2. Select a location from suggestions
3. In "Drop-off Location" field, type: `airport`
4. Select a location from suggestions
5. **Check:** Should see estimated time and fare
6. Click "Hire Driver Now"
7. **Check:** Should see success alert
8. **Check:** New ride should appear in "Driver Sessions" section

### 4. Verify Ride History
1. Scroll down to "Driver Sessions" section
2. **Check:** Should see your created ride with:
   - Pickup and dropoff locations
   - Price (₹)
   - Date and time
   - Status badge (pending/accepted/completed)
3. **Check:** Stats on right side should show "1" for Total Sessions

### 5. Test Logout
1. Click your name in top-right
2. Click "Sign Out"
3. **Check:** Should redirect to landing page
4. Try visiting dashboard again
5. **Check:** Should redirect to auth page (because no token)

### 6. Test Login
1. On auth page, click "Login" tab
2. Enter:
   - Email: john@test.com
   - Password: test1234
3. Click "Sign In"
4. **Check:** Should redirect to dashboard
5. **Check:** Should still see your name and previous ride

---

## 🔧 Backend API Testing (Thunder Client)

### Test 1: Register User
**Method:** POST  
**URL:** `http://localhost:5000/api/auth/register`  
**Body (JSON):**
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test1234"
}
```
**Expected:** 200 OK with token

### Test 2: Login
**Method:** POST  
**URL:** `http://localhost:5000/api/auth/login`  
**Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "test1234"
}
```
**Expected:** 200 OK with token  
**Action:** Copy the token!

### Test 3: Get User Profile
**Method:** GET  
**URL:** `http://localhost:5000/api/users/me`  
**Headers:**
- Authorization: `Bearer <paste_token_here>`

**Expected:** 200 OK with user data (no password)

### Test 4: Create Ride
**Method:** POST  
**URL:** `http://localhost:5000/api/rides`  
**Headers:**
- Authorization: `Bearer <paste_token_here>`
- Content-Type: `application/json`

**Body (JSON):**
```json
{
  "pickupLocation": "Downtown Bar & Grill",
  "dropoffLocation": "123 Oak Street",
  "price": 450
}
```
**Expected:** 201 Created with ride data

### Test 5: Get User's Rides
**Method:** GET  
**URL:** `http://localhost:5000/api/rides/my`  
**Headers:**
- Authorization: `Bearer <paste_token_here>`

**Expected:** 200 OK with array of rides

---

## ✅ What Should Work Now

### ✅ User Authentication
- Register new account
- Login with credentials
- JWT token stored in localStorage
- Auto-redirect if not authenticated

### ✅ Dynamic User Profile
- Dashboard shows logged-in user's name
- Profile dropdown shows name and email
- No more hardcoded "Alex Thompson"

### ✅ Dynamic Ride History
- Shows "No Driver Sessions Yet" when empty
- Shows ride cards when rides exist
- Displays real data from MongoDB
- Sorted newest first

### ✅ Ride Creation
- Book new ride from dashboard
- Ride appears immediately after creation
- Associated with logged-in user

### ✅ Proper Logout
- Clears token from storage
- Redirects to landing page
- Dashboard requires re-login

### ✅ Loading States
- Skeleton loaders while fetching
- "Loading..." during data fetch
- Error messages if fetch fails

### ✅ Stats Integration
- Total Sessions counts real rides
- This Month filters by current month
- Updates in real-time

---

## 🐛 Common Issues

### Issue 1: "Cannot connect to backend"
**Fix:**
1. Check backend terminal - is server running?
2. Should see "✅ Server running on port 5000"
3. If not, restart: `node src/backend/server.js`

### Issue 2: Dashboard shows "Loading..." forever
**Fix:**
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab - are API calls succeeding?
4. Check token exists: `localStorage.getItem('authToken')`

### Issue 3: "Invalid credentials" when logging in
**Fix:**
1. Make sure you registered first
2. Check email/password are correct
3. Passwords are case-sensitive

### Issue 4: Rides not showing
**Fix:**
1. Create a ride first (you might not have any)
2. Check browser console for API errors
3. Try refreshing the page

### Issue 5: "Access denied. No token provided"
**Fix:**
1. You need to login first
2. Token might have expired (7 days)
3. Login again to get fresh token

---

## 📱 Expected Behavior

### On Fresh Install (New User)
1. Visit dashboard → Redirects to auth
2. Register → Gets token → Redirects to dashboard
3. Dashboard shows:
   - Your name in top-right
   - "Welcome back, [YourName]!"
   - Empty state: "No Driver Sessions Yet"
   - Stats show "0" for Total Sessions

### After Creating Rides
1. Dashboard shows:
   - Your name
   - List of ride cards
   - Correct ride count in stats
   - Each ride with pickup/dropoff/price/status

### After Logout
1. Clicking "Sign Out" → Redirects to landing
2. Trying to visit dashboard → Redirects to auth
3. No data in localStorage

---

## 🎯 Success Indicators

You'll know it's working when:

1. ✅ Your name appears in profile dropdown (not "Alex Thompson")
2. ✅ Your email shows in dropdown menu
3. ✅ "Welcome back, [YourFirstName]!" greeting
4. ✅ Empty state or ride cards (not hardcoded data)
5. ✅ New rides appear after booking
6. ✅ Stats update with real counts
7. ✅ Logout redirects and clears session
8. ✅ Dashboard requires login to access

---

## 📞 Need Help?

### Check Backend Logs
Look for these in terminal:
- ✅ MongoDB Connected
- ✅ User indexes created
- ✅ Ride indexes created
- POST /api/auth/login 200
- GET /api/users/me 200
- GET /api/rides/my 200

### Check Browser Console
Look for:
- No red errors
- API calls returning 200 status
- Token stored: `localStorage.getItem('authToken')`

### Verify MongoDB
```bash
node check-db-data.js
```
Should show users in database

---

**Ready to test? Start with Step 1! 🚀**
