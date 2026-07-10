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

# Credentials from seed
EMAIL="coach.principal@hockey.com"
PASSWORD="CoachPassword123!"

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

# Function to extract value from JSON
extract_json() {
  echo "$1" | grep -o "\"$2\":\"[^\"]*\"" | head -1 | sed "s/\"$2\":\"//" | sed 's/".*//'
}

# Function to extract UUID from JSON
extract_id() {
  echo "$1" | grep -o '"id":"[^"]*"' | head -1 | sed 's/"id":"//' | sed 's/".*//'
}

print_header "ROUTINE TESTS - Comprehensive Suite"

# Step 0: Get auth token
print_header "Step 0: Get Authentication Token"
AUTH_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")

TOKEN=$(extract_json "$AUTH_RESPONSE" "token")
USER_ID=$(extract_id "$AUTH_RESPONSE")

if [ -n "$TOKEN" ]; then
  print_result 0 "Authentication successful"
  echo "Token: ${TOKEN:0:20}..."
else
  print_result 1 "Failed to get authentication token"
  exit 1
fi

# Get team ID from auth response
TEAM_ID=$(echo "$AUTH_RESPONSE" | grep -o '"teamId":"[^"]*"' | head -1 | sed 's/"teamId":"//' | sed 's/".*//')

if [ -n "$TEAM_ID" ]; then
  print_result 0 "Got team ID: $TEAM_ID"
else
  print_result 1 "Failed to get team ID"
  exit 1
fi

# Get exercise IDs
print_header "Step 1: Get Exercises"
EXERCISES_RESPONSE=$(curl -s -X GET "$BASE_URL/api/routines?teamId=$TEAM_ID&isTemplate=true&limit=100" \
  -H "Authorization: Bearer $TOKEN")

# Get first exercise for testing (we'll use dummy IDs for now since exercises might not exist)
# For this test, we'll extract from the database if available

print_header "Step 2: Create Routine"

CREATE_ROUTINE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/routines" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"Test Routine - Circuito Piernas\",
    \"description\": \"Test routine for piernas y core\",
    \"teamId\": \"$TEAM_ID\",
    \"workoutType\": \"circuit\",
    \"difficulty\": \"intermediate\",
    \"duration\": 60,
    \"targetAudience\": [\"forwards\", \"defenders\"],
    \"isTemplate\": true,
    \"exercises\": []
  }")

ROUTINE_ID=$(extract_id "$CREATE_ROUTINE_RESPONSE")

if [ -n "$ROUTINE_ID" ]; then
  print_result 0 "Routine created: $ROUTINE_ID"
  echo "Response: $CREATE_ROUTINE_RESPONSE"
else
  print_result 1 "Failed to create routine"
  echo "Response: $CREATE_ROUTINE_RESPONSE"
fi

print_header "Step 3: Get All Routines"

GET_ROUTINES_RESPONSE=$(curl -s -X GET "$BASE_URL/api/routines?teamId=$TEAM_ID&isTemplate=true" \
  -H "Authorization: Bearer $TOKEN")

if echo "$GET_ROUTINES_RESPONSE" | grep -q "\"success\":true"; then
  print_result 0 "Retrieved routines successfully"
  ROUTINE_COUNT=$(echo "$GET_ROUTINES_RESPONSE" | grep -o '"id"' | wc -l)
  echo "Found $ROUTINE_COUNT routine(s)"
else
  print_result 1 "Failed to retrieve routines"
fi

print_header "Step 4: Get Single Routine"

if [ -n "$ROUTINE_ID" ]; then
  GET_ROUTINE_RESPONSE=$(curl -s -X GET "$BASE_URL/api/routines/$ROUTINE_ID" \
    -H "Authorization: Bearer $TOKEN")

  if echo "$GET_ROUTINE_RESPONSE" | grep -q "\"id\":\"$ROUTINE_ID\""; then
    print_result 0 "Retrieved single routine"
    echo "Response: $GET_ROUTINE_RESPONSE"
  else
    print_result 1 "Failed to retrieve single routine"
  fi
fi

print_header "Step 5: Update Routine"

if [ -n "$ROUTINE_ID" ]; then
  UPDATE_ROUTINE_RESPONSE=$(curl -s -X PATCH "$BASE_URL/api/routines/$ROUTINE_ID" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{
      \"name\": \"Test Routine Updated\",
      \"description\": \"Updated description\",
      \"duration\": 75,
      \"difficulty\": \"advanced\"
    }")

  if echo "$UPDATE_ROUTINE_RESPONSE" | grep -q "\"name\":\"Test Routine Updated\""; then
    print_result 0 "Routine updated successfully"
  else
    print_result 1 "Failed to update routine"
  fi
fi

print_header "Step 6: Clone Routine"

if [ -n "$ROUTINE_ID" ]; then
  CLONE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/routines/$ROUTINE_ID/clone" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"newName\": \"Test Routine Clone\"}")

  CLONED_ID=$(extract_id "$CLONE_RESPONSE")

  if [ -n "$CLONED_ID" ]; then
    print_result 0 "Routine cloned successfully: $CLONED_ID"
  else
    print_result 1 "Failed to clone routine"
  fi
fi

print_header "Step 7: Delete Routine"

if [ -n "$ROUTINE_ID" ]; then
  DELETE_RESPONSE=$(curl -s -X DELETE "$BASE_URL/api/routines/$ROUTINE_ID" \
    -H "Authorization: Bearer $TOKEN")

  if echo "$DELETE_RESPONSE" | grep -q "\"success\":true"; then
    print_result 0 "Routine deleted successfully"
  else
    print_result 1 "Failed to delete routine"
  fi
fi

print_header "Step 8: Permission Tests (Viewer should not create)"

# Login as viewer (if exists in seed)
VIEWER_LOGIN=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"viewer@hockey.com\",\"password\":\"ViewerPassword123!\"}")

VIEWER_TOKEN=$(extract_json "$VIEWER_LOGIN" "token")

if [ -n "$VIEWER_TOKEN" ]; then
  CREATE_WITH_VIEWER=$(curl -s -X POST "$BASE_URL/api/routines" \
    -H "Authorization: Bearer $VIEWER_TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"name\": \"Should Fail\", \"teamId\": \"$TEAM_ID\", \"workoutType\": \"circuit\", \"difficulty\": \"beginner\", \"duration\": 30}")

  if echo "$CREATE_WITH_VIEWER" | grep -q "\"success\":false"; then
    print_result 0 "Viewer correctly denied from creating routine"
  else
    print_result 1 "Viewer should not be able to create routine"
  fi
fi

# Print summary
print_header "TEST SUMMARY"
echo -e "${GREEN}Tests Passed: $TESTS_PASSED${NC}"
echo -e "${RED}Tests Failed: $TESTS_FAILED${NC}"
TOTAL=$((TESTS_PASSED + TESTS_FAILED))
echo -e "${YELLOW}Total Tests: $TOTAL${NC}"

if [ $TESTS_FAILED -eq 0 ]; then
  echo ""
  echo -e "${GREEN}🎉 All tests passed!${NC}"
  exit 0
else
  echo ""
  echo -e "${RED}⚠️  Some tests failed${NC}"
  exit 1
fi
