#!/bin/bash

# Authentication System Test Script
# Run this to test the new authentication endpoints

echo "🔐 Authentication System - Test Script"
echo "======================================"
echo ""

API_URL="http://localhost:5000"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Register User
echo -e "${YELLOW}Test 1: Register User${NC}"
echo "POST $API_URL/api/auth/register"
REGISTER_RESPONSE=$(curl -s -X POST "$API_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }')

echo "$REGISTER_RESPONSE" | jq '.'
TOKEN=$(echo "$REGISTER_RESPONSE" | jq -r '.token')

if [ "$TOKEN" != "null" ] && [ ! -z "$TOKEN" ]; then
  echo -e "${GREEN}✓ Registration successful${NC}"
  echo "Token: $TOKEN"
else
  echo -e "${RED}✗ Registration failed${NC}"
  exit 1
fi

echo ""
echo ""

# Test 2: Login User
echo -e "${YELLOW}Test 2: Login User${NC}"
echo "POST $API_URL/api/auth/login"
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }')

echo "$LOGIN_RESPONSE" | jq '.'
LOGIN_TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.token')

if [ "$LOGIN_TOKEN" != "null" ] && [ ! -z "$LOGIN_TOKEN" ]; then
  echo -e "${GREEN}✓ Login successful${NC}"
else
  echo -e "${RED}✗ Login failed${NC}"
  exit 1
fi

echo ""
echo ""

# Test 3: Get Protected Profile
echo -e "${YELLOW}Test 3: Get User Profile (Protected)${NC}"
echo "GET $API_URL/api/auth/profile"
echo "Authorization: Bearer $LOGIN_TOKEN"
PROFILE_RESPONSE=$(curl -s -X GET "$API_URL/api/auth/profile" \
  -H "Authorization: Bearer $LOGIN_TOKEN")

echo "$PROFILE_RESPONSE" | jq '.'

PROFILE_SUCCESS=$(echo "$PROFILE_RESPONSE" | jq -r '.success')

if [ "$PROFILE_SUCCESS" = "true" ]; then
  echo -e "${GREEN}✓ Profile retrieval successful${NC}"
else
  echo -e "${RED}✗ Profile retrieval failed${NC}"
  exit 1
fi

echo ""
echo ""

# Test 4: Invalid Token
echo -e "${YELLOW}Test 4: Invalid Token (Should Fail)${NC}"
echo "GET $API_URL/api/auth/profile"
echo "Authorization: Bearer invalid-token"
INVALID_RESPONSE=$(curl -s -X GET "$API_URL/api/auth/profile" \
  -H "Authorization: Bearer invalid-token")

echo "$INVALID_RESPONSE" | jq '.'

INVALID_SUCCESS=$(echo "$INVALID_RESPONSE" | jq -r '.success')

if [ "$INVALID_SUCCESS" != "true" ]; then
  echo -e "${GREEN}✓ Invalid token correctly rejected${NC}"
else
  echo -e "${RED}✗ Invalid token should have been rejected${NC}"
fi

echo ""
echo -e "${GREEN}======================================"
echo "✓ All tests completed!${NC}"
