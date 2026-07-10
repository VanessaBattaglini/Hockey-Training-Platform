#!/bin/bash

BASE_URL="http://localhost:3000/api/auth"

echo "================================"
echo "TEST 1: Register new coach"
echo "================================"
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/register" \
  -H "Content-Type: application/json" \
  -d '{"email":"coach@hockey.com","password":"Password123!","firstName":"Juan","lastName":"García","role":"coach"}')

echo "$REGISTER_RESPONSE"
TOKEN=$(echo "$REGISTER_RESPONSE" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo ""
echo "Token: $TOKEN"
echo ""

echo "================================"
echo "TEST 2: Login with credentials"
echo "================================"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"coach@hockey.com","password":"Password123!"}')

echo "$LOGIN_RESPONSE"
LOGIN_TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo ""
echo "Login Token: $LOGIN_TOKEN"
echo ""

echo "================================"
echo "TEST 3: Get current user (with token)"
echo "================================"
if [ -n "$LOGIN_TOKEN" ]; then
  curl -s -X GET "$BASE_URL/me" \
    -H "Authorization: Bearer $LOGIN_TOKEN"
  echo ""
else
  echo "No token available"
fi

echo ""
echo "================================"
echo "TEST 4: Try login with wrong password"
echo "================================"
curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"coach@hockey.com","password":"WrongPassword"}'
echo ""

echo ""
echo "================================"
echo "TEST 5: Try to access /me without token"
echo "================================"
curl -s -X GET "$BASE_URL/me"
echo ""
