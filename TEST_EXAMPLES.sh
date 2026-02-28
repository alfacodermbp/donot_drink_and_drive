#!/usr/bin/env bash

# Thunder Client / Postman / cURL Authentication API Tests
# Copy and paste these commands into your terminal or Thunder Client

echo "🔐 Authentication API Test Examples"
echo "===================================="
echo ""

# ==================== TEST 1: REGISTER ====================
echo "1️⃣ Register New User"
echo "-------------------"
echo ""
echo "Method: POST"
echo "URL: http://localhost:5000/api/auth/register"
echo "Body (JSON):"
echo '{'
echo '  "name": "Jane Smith",'
echo '  "email": "jane@example.com",'
echo '  "password": "SecurePass123",'
echo '  "passwordConfirm": "SecurePass123"'
echo '}'
echo ""
echo "cURL Command:"
echo 'curl -X POST http://localhost:5000/api/auth/register \'
echo '  -H "Content-Type: application/json" \'
echo '  -d '\''{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "SecurePass123",
    "passwordConfirm": "SecurePass123"
  }'\'''
echo ""
echo "Expected Response (201 Created):"
echo '{'
echo '  "success": true,'
echo '  "message": "User registered successfully",'
echo '  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",'
echo '  "user": {'
echo '    "id": "507f1f77bcf86cd799439011",'
echo '    "name": "Jane Smith",'
echo '    "email": "jane@example.com"'
echo '  }'
echo '}'
echo ""
echo "---"
echo ""

# ==================== TEST 2: LOGIN ====================
echo "2️⃣ Login"
echo "-------"
echo ""
echo "Method: POST"
echo "URL: http://localhost:5000/api/auth/login"
echo "Body (JSON):"
echo '{'
echo '  "email": "jane@example.com",'
echo '  "password": "SecurePass123"'
echo '}'
echo ""
echo "cURL Command:"
echo 'curl -X POST http://localhost:5000/api/auth/login \'
echo '  -H "Content-Type: application/json" \'
echo '  -d '\''{
    "email": "jane@example.com",
    "password": "SecurePass123"
  }'\'''
echo ""
echo "Expected Response (200 OK):"
echo '{'
echo '  "success": true,'
echo '  "message": "Login successful",'
echo '  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",'
echo '  "user": {'
echo '    "id": "507f1f77bcf86cd799439011",'
echo '    "name": "Jane Smith",'
echo '    "email": "jane@example.com"'
echo '  }'
echo '}'
echo ""
echo "⚠️ SAVE THIS TOKEN - You'll need it for the next test!"
echo "---"
echo ""

# ==================== TEST 3: GET PROFILE ====================
echo "3️⃣ Get User Profile (Protected Route)"
echo "------------------------------------"
echo ""
echo "Method: GET"
echo "URL: http://localhost:5000/api/auth/profile"
echo "Headers:"
echo '  Authorization: Bearer YOUR_JWT_TOKEN_HERE'
echo '  Content-Type: application/json'
echo ""
echo "cURL Command:"
echo 'curl -X GET http://localhost:5000/api/auth/profile \'
echo '  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \'
echo '  -H "Content-Type: application/json"'
echo ""
echo "Expected Response (200 OK):"
echo '{'
echo '  "success": true,'
echo '  "user": {'
echo '    "id": "507f1f77bcf86cd799439011",'
echo '    "name": "Jane Smith",'
echo '    "email": "jane@example.com",'
echo '    "createdAt": "2026-02-12T10:30:00.000Z"'
echo '  }'
echo '}'
echo ""
echo "---"
echo ""

# ==================== ERROR TESTS ====================
echo "❌ Error Scenarios"
echo "=================="
echo ""

# Error 1: Missing password confirmation
echo "1. Register without password confirmation (400 Bad Request)"
echo '  Error: "Passwords do not match"'
echo ""

# Error 2: Short password
echo "2. Register with password < 6 chars (400 Bad Request)"
echo '  Error: "Password must be at least 6 characters"'
echo ""

# Error 3: Invalid email
echo "3. Register with invalid email format (400 Bad Request)"
echo '  Error: "Invalid email format"'
echo ""

# Error 4: Duplicate email
echo "4. Register with existing email (409 Conflict)"
echo '  Error: "Email already registered"'
echo ""

# Error 5: Missing login fields
echo "5. Login without email (400 Bad Request)"
echo '  Error: "Please provide email and password"'
echo ""

# Error 6: Wrong password
echo "6. Login with wrong password (401 Unauthorized)"
echo '  Error: "Invalid email or password"'
echo ""

# Error 7: No token on profile
echo "7. Get profile without token (401 Unauthorized)"
echo '  Error: "No token provided"'
echo ""

# Error 8: Invalid token
echo "8. Get profile with invalid token (401 Unauthorized)"
echo '  Error: "Invalid token"'
echo ""

echo "---"
echo ""

# ==================== AUTOMATION ====================
echo "🤖 Run Automated Tests"
echo "====================="
echo ""
echo "PowerShell (Windows):"
echo "  pwsh test-auth-powershell.ps1"
echo ""
echo "Bash (Linux/Mac):"
echo "  bash test-auth.sh"
echo ""

echo "---"
echo ""

# ==================== QUICK REFERENCE ====================
echo "📋 Quick Reference"
echo "=================="
echo ""
echo "Field Validation Rules:"
echo "  - name: Required, non-empty"
echo "  - email: Required, valid format (RFC 5322)"
echo "  - password: Required, minimum 6 characters"
echo "  - passwordConfirm: Must match password (registration only)"
echo ""
echo "Security Features:"
echo "  - Passwords hashed with bcryptjs (10 salt rounds)"
echo "  - JWT tokens valid for 7 days"
echo "  - Email uniqueness enforced by MongoDB index"
echo "  - Protected routes verified with JWT signature"
echo ""
echo "Status Codes:"
echo "  201 Created - Successful registration"
echo "  200 OK - Successful login or profile retrieval"
echo "  400 Bad Request - Validation failed"
echo "  401 Unauthorized - Missing/invalid token or credentials"
echo "  404 Not Found - User not found"
echo "  409 Conflict - Email already registered"
echo "  500 Internal Server Error - Server error"
echo ""

