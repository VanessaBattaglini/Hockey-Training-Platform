#!/bin/bash

BASE_URL="http://localhost:3000/api/auth"

echo "================================"
echo "TEST: Login with seeded coach"
echo "================================"
RESPONSE=$(curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"CoachPassword123!"}')

echo "$RESPONSE"
TOKEN=$(echo "$RESPONSE" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo ""
echo "Token: $TOKEN"
echo ""

if [ -n "$TOKEN" ]; then
  echo "================================"
  echo "✅ Login successful!"
  echo "================================"
  echo "Database seed test completed!"
else
  echo "❌ Login failed"
fi
