#!/bin/bash

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

BASE_URL="http://localhost:3000"
TESTS_PASSED=0
TESTS_FAILED=0

# Function to print section headers
print_header() {
  echo ""
  echo -e "${BLUE}========================================${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}========================================${NC}"
}

# Function to print test result
print_result() {
  if [ $1 -eq 0 ]; then
    echo -e "${GREEN}✅ PASS: $2${NC}"
    ((TESTS_PASSED++))
  else
    echo -e "${RED}❌ FAIL: $2${NC}"
    ((TESTS_FAILED++))
  fi
}

# Test 1: Health Check
print_header "Test 1: Server Health Check"
RESPONSE=$(curl -s -w "\n%{http_code}" "$BASE_URL/api/health")
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

if [ "$HTTP_CODE" = "200" ]; then
  echo "HTTP Status: $HTTP_CODE ✓"
  echo "Response: $BODY"
  
  if echo "$BODY" | grep -q '"status":"OK"'; then
    print_result 0 "Server is healthy and running"
  else
    print_result 1 "Server response missing expected fields"
  fi
  
  if echo "$BODY" | grep -q '"database":"Connected"'; then
    print_result 0 "Database is connected"
  else
    print_result 1 "Database connection status missing"
  fi
else
  print_result 1 "Server health check failed (HTTP $HTTP_CODE)"
fi

# Test 2: Register New User
print_header "Test 2: User Registration"
TIMESTAMP=$(date +%s)
NEW_EMAIL="testcoach_${TIMESTAMP}@hockey.com"

REGISTER_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$NEW_EMAIL\",\"password\":\"TestPass123!\",\"firstName\":\"Test\",\"lastName\":\"Coach\",\"role\":\"coach\"}")

HTTP_CODE=$(echo "$REGISTER_RESPONSE" | tail -n1)
BODY=$(echo "$REGISTER_RESPONSE" | head -n-1)

echo "Email created: $NEW_EMAIL"
echo "HTTP Status: $HTTP_CODE"

if [ "$HTTP_CODE" = "201" ]; then
  print_result 0 "User registered successfully"
  TOKEN=$(echo "$BODY" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
  NEW_USER_ID=$(echo "$BODY" | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)
  echo "New User ID: $NEW_USER_ID"
  echo "Token obtained: ${TOKEN:0:50}..."
else
  print_result 1 "User registration failed (HTTP $HTTP_CODE)"
  echo "Response: $BODY"
fi

# Test 3: Login with existing coach
print_header "Test 3: User Login"
LOGIN_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"CoachPassword123!"}')

HTTP_CODE=$(echo "$LOGIN_RESPONSE" | tail -n1)
BODY=$(echo "$LOGIN_RESPONSE" | head -n-1)

echo "HTTP Status: $HTTP_CODE"

if [ "$HTTP_CODE" = "200" ]; then
  print_result 0 "Login successful"
  TOKEN=$(echo "$BODY" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
  COACH_ID=$(echo "$BODY" | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)
  echo "Coach ID: $COACH_ID"
  echo "Token: ${TOKEN:0:50}..."
else
  print_result 1 "Login failed (HTTP $HTTP_CODE)"
  echo "Response: $BODY"
  exit 1
fi

# Test 4: Get Current User (Protected Route)
print_header "Test 4: Get Current User (JWT Protected)"
ME_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET "$BASE_URL/api/auth/me" \
  -H "Authorization: Bearer $TOKEN")

HTTP_CODE=$(echo "$ME_RESPONSE" | tail -n1)
BODY=$(echo "$ME_RESPONSE" | head -n-1)

echo "HTTP Status: $HTTP_CODE"

if [ "$HTTP_CODE" = "200" ]; then
  print_result 0 "Protected route accessible with valid token"
  echo "User Data: $BODY"
else
  print_result 1 "Failed to access protected route (HTTP $HTTP_CODE)"
fi

# Test 5: Access Protected Route Without Token
print_header "Test 5: Protected Route Without Token (Should Fail)"
NO_TOKEN_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET "$BASE_URL/api/auth/me")

HTTP_CODE=$(echo "$NO_TOKEN_RESPONSE" | tail -n1)

if [ "$HTTP_CODE" = "401" ]; then
  print_result 0 "Correctly rejected request without token (HTTP 401)"
else
  print_result 1 "Security issue: Request without token should return 401 (got $HTTP_CODE)"
fi

# Test 6: Login with Wrong Password
print_header "Test 6: Login with Wrong Password (Should Fail)"
WRONG_PASS_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"coach.principal@hockey.com","password":"WrongPassword123!"}')

HTTP_CODE=$(echo "$WRONG_PASS_RESPONSE" | tail -n1)

if [ "$HTTP_CODE" = "401" ]; then
  print_result 0 "Correctly rejected wrong password (HTTP 401)"
else
  print_result 1 "Security issue: Wrong password should return 401 (got $HTTP_CODE)"
fi

# Test 7: Database Query - Verify Data
print_header "Test 7: Database Data Verification"

# Query users
USERS_COUNT=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM users;" 2>/dev/null)
if [ -n "$USERS_COUNT" ]; then
  print_result 0 "Can query users table - Count: $USERS_COUNT"
else
  print_result 1 "Cannot query users table"
fi

# Query teams
TEAMS_COUNT=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM teams;" 2>/dev/null)
if [ -n "$TEAMS_COUNT" ]; then
  print_result 0 "Can query teams table - Count: $TEAMS_COUNT"
else
  print_result 1 "Cannot query teams table"
fi

# Query players
PLAYERS_COUNT=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM players;" 2>/dev/null)
if [ -n "$PLAYERS_COUNT" ]; then
  print_result 0 "Can query players table - Count: $PLAYERS_COUNT"
else
  print_result 1 "Cannot query players table"
fi

# Query exercises
EXERCISES_COUNT=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM exercises;" 2>/dev/null)
if [ -n "$EXERCISES_COUNT" ]; then
  print_result 0 "Can query exercises table - Count: $EXERCISES_COUNT"
else
  print_result 1 "Cannot query exercises table"
fi

# Query workouts
WORKOUTS_COUNT=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM workouts;" 2>/dev/null)
if [ -n "$WORKOUTS_COUNT" ]; then
  print_result 0 "Can query workouts table - Count: $WORKOUTS_COUNT"
else
  print_result 1 "Cannot query workouts table"
fi

# Test 8: Verify Data Integrity
print_header "Test 8: Data Integrity Check"

# Check if coach exists
COACH_EXISTS=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM users WHERE email = 'coach.principal@hockey.com';" 2>/dev/null)
if [ "$COACH_EXISTS" -eq 1 ]; then
  print_result 0 "Principal coach data exists in database"
else
  print_result 1 "Principal coach data missing"
fi

# Check if team exists
TEAM_EXISTS=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM teams WHERE name = 'Hockey Club Rojo';" 2>/dev/null)
if [ "$TEAM_EXISTS" -eq 1 ]; then
  print_result 0 "Hockey Club Rojo team exists"
else
  print_result 1 "Team data missing"
fi

# Check players relationship
PLAYERS_WITH_TEAM=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM players WHERE \"teamId\" IS NOT NULL;" 2>/dev/null)
if [ "$PLAYERS_WITH_TEAM" -gt 0 ]; then
  print_result 0 "Players properly linked to teams ($PLAYERS_WITH_TEAM players)"
else
  print_result 1 "Players not linked to teams"
fi

# Test 9: Token Expiration Header
print_header "Test 9: JWT Token Validation"
TOKEN_PAYLOAD=$(echo "$TOKEN" | cut -d'.' -f2)
# Try to decode (base64)
DECODED=$(echo "$TOKEN_PAYLOAD" | base64 -d 2>/dev/null)
if echo "$DECODED" | grep -q "userId\|email\|role"; then
  print_result 0 "JWT token contains valid claims"
  echo "Token claims: $DECODED"
else
  print_result 1 "JWT token invalid or missing claims"
fi

# Test 10: API Response Format
print_header "Test 10: API Response Format Validation"
RESPONSE=$(curl -s -X GET "$BASE_URL/api/auth/me" -H "Authorization: Bearer $TOKEN")

if echo "$RESPONSE" | grep -q '"user"'; then
  print_result 0 "Response contains 'user' object"
else
  print_result 1 "Response missing 'user' object"
fi

if echo "$RESPONSE" | grep -q '"email"'; then
  print_result 0 "Response contains 'email' field"
else
  print_result 1 "Response missing 'email' field"
fi

if echo "$RESPONSE" | grep -q '"firstName"'; then
  print_result 0 "Response contains 'firstName' field"
else
  print_result 1 "Response missing 'firstName' field"
fi

# Test 11: Database Connection Pool
print_header "Test 11: Database Connection Stability"
for i in {1..5}; do
  RESPONSE=$(curl -s "$BASE_URL/api/health")
  if echo "$RESPONSE" | grep -q '"database":"Connected"'; then
    print_result 0 "Connection check $i/5"
  else
    print_result 1 "Connection check $i/5 failed"
    break
  fi
done

# Test 12: Data Relationships
print_header "Test 12: Database Relationships"

# Check team-player relationship
TEAM_PLAYER_REL=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM players p JOIN teams t ON p.\"teamId\" = t.id;" 2>/dev/null)
if [ "$TEAM_PLAYER_REL" -gt 0 ]; then
  print_result 0 "Team-Player relationships intact ($TEAM_PLAYER_REL records)"
else
  print_result 1 "Team-Player relationship broken"
fi

# Check workout-exercise relationship
WORKOUT_EXERCISE_REL=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM workout_exercises;" 2>/dev/null)
if [ "$WORKOUT_EXERCISE_REL" -gt 0 ]; then
  print_result 0 "Workout-Exercise assignments exist ($WORKOUT_EXERCISE_REL records)"
else
  print_result 1 "Workout-Exercise relationships missing"
fi

# Check player-goal relationship
PLAYER_GOAL_REL=$(psql -U postgres -d hockey_training -t -c "SELECT COUNT(*) FROM goals;" 2>/dev/null)
if [ "$PLAYER_GOAL_REL" -gt 0 ]; then
  print_result 0 "Player goals exist ($PLAYER_GOAL_REL records)"
else
  print_result 1 "Player goals missing"
fi

# Final Summary
print_header "Test Summary"
TOTAL_TESTS=$((TESTS_PASSED + TESTS_FAILED))
echo -e "${GREEN}Passed: $TESTS_PASSED${NC}"
echo -e "${RED}Failed: $TESTS_FAILED${NC}"
echo -e "Total: $TOTAL_TESTS${NC}"

if [ $TESTS_FAILED -eq 0 ]; then
  echo -e "\n${GREEN}🎉 ALL TESTS PASSED! System is fully operational.${NC}"
  exit 0
else
  echo -e "\n${RED}⚠️  Some tests failed. Please review the issues above.${NC}"
  exit 1
fi
