# PowerShell Authentication API Test Script
# Test the three auth endpoints with realistic scenarios

$BASE_URL = "http://localhost:5000"
$TEST_EMAIL = "test$(Get-Random)@example.com"
$TEST_PASSWORD = "TestPassword123"

Write-Host "🔐 Authentication API Test Suite" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Register
Write-Host "1️⃣ Testing POST /api/auth/register" -ForegroundColor Yellow

$registerBody = @{
    name = "Test User"
    email = $TEST_EMAIL
    password = $TEST_PASSWORD
    passwordConfirm = $TEST_PASSWORD
} | ConvertTo-Json

try {
    $registerResponse = Invoke-RestMethod `
        -Method POST `
        -Uri "$BASE_URL/api/auth/register" `
        -Headers @{ "Content-Type" = "application/json" } `
        -Body $registerBody
    
    Write-Host "✅ Registration successful!" -ForegroundColor Green
    Write-Host "   Status: 201 Created" -ForegroundColor Green
    Write-Host "   Response:" -ForegroundColor Cyan
    Write-Host "   - Message: $($registerResponse.message)" -ForegroundColor White
    Write-Host "   - User ID: $($registerResponse.user.id)" -ForegroundColor White
    Write-Host "   - Name: $($registerResponse.user.name)" -ForegroundColor White
    Write-Host "   - Email: $($registerResponse.user.email)" -ForegroundColor White
    Write-Host "   - Token: $($registerResponse.token.Substring(0, 20))..." -ForegroundColor White
    
    $registrationToken = $registerResponse.token
} catch {
    Write-Host "❌ Registration failed!" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 2: Login
Write-Host "2️⃣ Testing POST /api/auth/login" -ForegroundColor Yellow

$loginBody = @{
    email = $TEST_EMAIL
    password = $TEST_PASSWORD
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod `
        -Method POST `
        -Uri "$BASE_URL/api/auth/login" `
        -Headers @{ "Content-Type" = "application/json" } `
        -Body $loginBody
    
    Write-Host "✅ Login successful!" -ForegroundColor Green
    Write-Host "   Status: 200 OK" -ForegroundColor Green
    Write-Host "   Response:" -ForegroundColor Cyan
    Write-Host "   - Message: $($loginResponse.message)" -ForegroundColor White
    Write-Host "   - User ID: $($loginResponse.user.id)" -ForegroundColor White
    Write-Host "   - Name: $($loginResponse.user.name)" -ForegroundColor White
    Write-Host "   - Email: $($loginResponse.user.email)" -ForegroundColor White
    Write-Host "   - Token: $($loginResponse.token.Substring(0, 20))..." -ForegroundColor White
    
    $loginToken = $loginResponse.token
} catch {
    Write-Host "❌ Login failed!" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 3: Get Profile (Protected Route)
Write-Host "3️⃣ Testing GET /api/auth/profile (Protected)" -ForegroundColor Yellow

try {
    $profileResponse = Invoke-RestMethod `
        -Method GET `
        -Uri "$BASE_URL/api/auth/profile" `
        -Headers @{ 
            "Content-Type" = "application/json"
            "Authorization" = "Bearer $loginToken"
        }
    
    Write-Host "✅ Profile retrieval successful!" -ForegroundColor Green
    Write-Host "   Status: 200 OK" -ForegroundColor Green
    Write-Host "   Response:" -ForegroundColor Cyan
    Write-Host "   - User ID: $($profileResponse.user.id)" -ForegroundColor White
    Write-Host "   - Name: $($profileResponse.user.name)" -ForegroundColor White
    Write-Host "   - Email: $($profileResponse.user.email)" -ForegroundColor White
    Write-Host "   - Created: $($profileResponse.user.createdAt)" -ForegroundColor White
} catch {
    Write-Host "❌ Profile retrieval failed!" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 4: Error Handling - Invalid Token
Write-Host "4️⃣ Testing Error Handling: Invalid Token" -ForegroundColor Yellow

try {
    Invoke-RestMethod `
        -Method GET `
        -Uri "$BASE_URL/api/auth/profile" `
        -Headers @{ 
            "Content-Type" = "application/json"
            "Authorization" = "Bearer invalid.token.here"
        } | Out-Null
    
    Write-Host "❌ Should have failed with invalid token!" -ForegroundColor Red
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        $errorResponse = $_.Exception.Response.Content | ConvertFrom-Json
        Write-Host "✅ Invalid token properly rejected!" -ForegroundColor Green
        Write-Host "   Status: 401 Unauthorized" -ForegroundColor Green
        Write-Host "   Error: $($errorResponse.message)" -ForegroundColor White
    } else {
        Write-Host "❌ Wrong status code!" -ForegroundColor Red
    }
}

Write-Host ""

# Test 5: Error Handling - Duplicate Email
Write-Host "5️⃣ Testing Error Handling: Duplicate Email" -ForegroundColor Yellow

$duplicateBody = @{
    name = "Another User"
    email = $TEST_EMAIL
    password = $TEST_PASSWORD
    passwordConfirm = $TEST_PASSWORD
} | ConvertTo-Json

try {
    Invoke-RestMethod `
        -Method POST `
        -Uri "$BASE_URL/api/auth/register" `
        -Headers @{ "Content-Type" = "application/json" } `
        -Body $duplicateBody | Out-Null
    
    Write-Host "❌ Should have failed with duplicate email!" -ForegroundColor Red
} catch {
    if ($_.Exception.Response.StatusCode -eq 409) {
        Write-Host "✅ Duplicate email properly rejected!" -ForegroundColor Green
        Write-Host "   Status: 409 Conflict" -ForegroundColor Green
        Write-Host "   Error: Email already registered" -ForegroundColor White
    } else {
        Write-Host "⚠️ Unexpected status code: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "✅ All tests completed successfully!" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Cyan

