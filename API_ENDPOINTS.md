# Fitness Tracker API Endpoints

**Base URL**: `http://localhost:5000`

---

## 1. AUTHENTICATION ENDPOINTS

### 1.1 Register New User
- **Method**: `POST`
- **Endpoint**: `/api/auth/register`
- **Access**: Public
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```
- **Response** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
- **Error Response** (400):
```json
{
  "msg": "User already exists"
}
```

---

### 1.2 Login User
- **Method**: `POST`
- **Endpoint**: `/api/auth/login`
- **Access**: Public
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```
- **Response** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
- **Error Response** (400):
```json
{
  "msg": "Invalid credentials"
}
```

---

## 2. USER PROFILE ENDPOINTS

### 2.1 Get Current User Profile
- **Method**: `GET`
- **Endpoint**: `/api/users/me`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**: None

- **Response** (200 OK):
```json
{
  "_id": "63f45a2b1c8d9e2f3a4b5c6d",
  "name": "John Doe",
  "email": "john@example.com",
  "height": 175,
  "weight": 70,
  "age": 28,
  "goals": "Lose weight and build muscle",
  "bmi": 22.86,
  "date": "2026-02-28T10:30:00.000Z"
}
```

---

### 2.2 Update User Profile & Health Data
- **Method**: `PUT`
- **Endpoint**: `/api/users/me`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**:
```json
{
  "height": 175,
  "weight": 75,
  "age": 28,
  "goals": "Build muscle and lose fat"
}
```
- **Response** (200 OK):
```json
{
  "_id": "63f45a2b1c8d9e2f3a4b5c6d",
  "name": "John Doe",
  "email": "john@example.com",
  "height": 175,
  "weight": 75,
  "age": 28,
  "goals": "Build muscle and lose fat",
  "bmi": 24.49
}
```

---

## 3. ACTIVITY TRACKING ENDPOINTS

### 3.1 Log New Activity/Workout
- **Method**: `POST`
- **Endpoint**: `/api/activities`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**:
```json
{
  "type": "running",
  "duration": 30,
  "calories": 300,
  "steps": 5000
}
```
- **Note**: Supported types: `running`, `walking`, `gym`, `cycling`, `swimming`, `yoga`, etc.

- **Response** (200 OK):
```json
{
  "_id": "63f45a2b1c8d9e2f3a4b5c7e",
  "user": "63f45a2b1c8d9e2f3a4b5c6d",
  "type": "running",
  "duration": 30,
  "calories": 300,
  "steps": 5000,
  "date": "2026-02-28T14:25:00.000Z"
}
```

---

### 3.2 Get All User Activities
- **Method**: `GET`
- **Endpoint**: `/api/activities`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**: None
- **Query Parameters**: None (returns last 10 by default, sorted by date)

- **Response** (200 OK):
```json
[
  {
    "_id": "63f45a2b1c8d9e2f3a4b5c7e",
    "user": "63f45a2b1c8d9e2f3a4b5c6d",
    "type": "running",
    "duration": 30,
    "calories": 300,
    "steps": 5000,
    "date": "2026-02-28T14:25:00.000Z"
  },
  {
    "_id": "63f45a2b1c8d9e2f3a4b5c7f",
    "user": "63f45a2b1c8d9e2f3a4b5c6d",
    "type": "gym",
    "duration": 45,
    "calories": 400,
    "steps": 0,
    "date": "2026-02-27T16:10:00.000Z"
  }
]
```

---

## 4. DIET & NUTRITION ENDPOINTS

### 4.1 Log New Meal
- **Method**: `POST`
- **Endpoint**: `/api/diets`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**:
```json
{
  "meal": "Breakfast",
  "calories": 500,
  "items": ["2 eggs", "whole wheat bread", "orange juice", "butter"]
}
```
- **Note**: Meal types: `Breakfast`, `Lunch`, `Dinner`, `Snack`, etc.

- **Response** (200 OK):
```json
{
  "_id": "63f45a2b1c8d9e2f3a4b5c8g",
  "user": "63f45a2b1c8d9e2f3a4b5c6d",
  "meal": "Breakfast",
  "calories": 500,
  "items": ["2 eggs", "whole wheat bread", "orange juice", "butter"],
  "date": "2026-02-28T08:30:00.000Z"
}
```

---

### 4.2 Get All User Meals
- **Method**: `GET`
- **Endpoint**: `/api/diets`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**: None
- **Query Parameters**: None (returns last 10 by default, sorted by date)

- **Response** (200 OK):
```json
[
  {
    "_id": "63f45a2b1c8d9e2f3a4b5c8g",
    "user": "63f45a2b1c8d9e2f3a4b5c6d",
    "meal": "Breakfast",
    "calories": 500,
    "items": ["2 eggs", "whole wheat bread", "orange juice", "butter"],
    "date": "2026-02-28T08:30:00.000Z"
  },
  {
    "_id": "63f45a2b1c8d9e2f3a4b5c8h",
    "user": "63f45a2b1c8d9e2f3a4b5c6d",
    "meal": "Lunch",
    "calories": 700,
    "items": ["chicken breast", "rice", "vegetables", "salad"],
    "date": "2026-02-28T12:45:00.000Z"
  }
]
```

---

## 5. AI RECOMMENDATIONS ENDPOINTS

### 5.1 Generate AI Recommendations
- **Method**: `POST`
- **Endpoint**: `/api/recommendations`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**: None (uses user's profile, activities, and diet data)

- **Response** (200 OK):
```json
{
  "_id": "63f45a2b1c8d9e2f3a4b5c9i",
  "user": "63f45a2b1c8d9e2f3a4b5c6d",
  "workoutPlan": {
    "week": 1,
    "monday": {
      "exercise": "Running",
      "duration": 30,
      "intensity": "moderate"
    },
    "tuesday": {
      "exercise": "Strength Training",
      "duration": 45,
      "intensity": "high"
    },
    "wednesday": {
      "exercise": "Rest or Yoga",
      "duration": 20,
      "intensity": "low"
    }
  },
  "dietPlan": {
    "dailyCalories": 2000,
    "macros": {
      "protein": "30%",
      "carbs": "45%",
      "fats": "25%"
    },
    "meals": [
      {
        "name": "Breakfast",
        "calories": 400,
        "items": ["oatmeal", "berries", "almond milk"]
      },
      {
        "name": "Lunch",
        "calories": 600,
        "items": ["grilled chicken", "brown rice", "broccoli"]
      }
    ]
  },
  "createdAt": "2026-02-28T15:20:00.000Z"
}
```

---

### 5.2 Get Past Recommendations
- **Method**: `GET`
- **Endpoint**: `/api/recommendations`
- **Access**: Private (requires JWT token)
- **Headers**:
  - `Authorization: Bearer {token}`
  - `Content-Type: application/json`
- **Request Body**: None
- **Query Parameters**: None (returns all past recommendations, sorted by date)

- **Response** (200 OK):
```json
[
  {
    "_id": "63f45a2b1c8d9e2f3a4b5c9i",
    "user": "63f45a2b1c8d9e2f3a4b5c6d",
    "workoutPlan": { /* ... */ },
    "dietPlan": { /* ... */ },
    "createdAt": "2026-02-28T15:20:00.000Z"
  },
  {
    "_id": "63f45a2b1c8d9e2f3a4b5c9j",
    "user": "63f45a2b1c8d9e2f3a4b5c6d",
    "workoutPlan": { /* ... */ },
    "dietPlan": { /* ... */ },
    "createdAt": "2026-02-27T10:15:00.000Z"
  }
]
```

---

## Authentication Flow Example

1. **Register User**:
```bash
POST /api/auth/register
Body: { "name": "John", "email": "john@example.com", "password": "pass123" }
Response: { "token": "..." }
```

2. **Save Token** (use for all private requests)

3. **Get Profile**:
```bash
GET /api/users/me
Header: Authorization: Bearer {token}
Response: { user profile data }
```

4. **Update Profile**:
```bash
PUT /api/users/me
Header: Authorization: Bearer {token}
Body: { "height": 175, "weight": 70, "age": 28 }
Response: { updated user data with BMI }
```

5. **Log Activity**:
```bash
POST /api/activities
Header: Authorization: Bearer {token}
Body: { "type": "running", "duration": 30, "calories": 300 }
Response: { activity record }
```

6. **Log Meal**:
```bash
POST /api/diets
Header: Authorization: Bearer {token}
Body: { "meal": "Breakfast", "calories": 500, "items": [...] }
Response: { meal record }
```

7. **Get AI Recommendations**:
```bash
POST /api/recommendations
Header: Authorization: Bearer {token}
Response: { workoutPlan, dietPlan }
```

---

## Common Error Responses

### 401 Unauthorized
```json
{
  "msg": "No token, authorization denied"
}
```
or
```json
{
  "msg": "Token is not valid"
}
```

### 404 Not Found
```json
{
  "msg": "User not found"
}
```

### 500 Server Error
```json
{
  "error": "Server error"
}
```

---

## Running the Backend

```bash
# Install dependencies
npm install

# Create .env file with your credentials
# (Copy from .env.example)

# Start the server
npm start

# Output should show:
# MongoDB Connected: cluster0.mongodb.net
# Server running on port 5000
```

---

## Testing with Postman/cURL

### Example cURL Commands:

**Register User**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'
```

**Login**:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

**Get Profile**:
```bash
curl -X GET http://localhost:5000/api/users/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Log Activity**:
```bash
curl -X POST http://localhost:5000/api/activities \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"type":"running","duration":30,"calories":300,"steps":5000}'
```
