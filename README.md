# Fitness Tracker Backend - Quick Start

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the backend folder (copy from `.env.example`):
```
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
PORT=5000
```

### 3. Start the Server
```bash
npm start
```

Expected output:
```
MongoDB Connected
Server running on port 5000
```

---

## API Testing

Use **Postman** or **Insomnia** to test endpoints, or refer to `API_ENDPOINTS.md` for cURL commands.

### Quick Test Flow:
1. **Register**: `POST /api/auth/register`
2. **Login**: `POST /api/auth/login` -> Get token
3. **Update Profile**: `PUT /api/users/me` -> Add health data
4. **Log Activity**: `POST /api/activities`
5. **Log Meal**: `POST /api/diets`
6. **Get Recommendations**: `POST /api/recommendations`

---

## Development

For auto-reload during development:
```bash
npm run dev
```

---

## Endpoints Summary

| Module | Method | Route | Public/Private |
|--------|--------|-------|----------------|
| Auth | POST | `/api/auth/register` | Public |
| Auth | POST | `/api/auth/login` | Public |
| Users | GET | `/api/users/me` | Private |
| Users | PUT | `/api/users/me` | Private |
| Activities | POST | `/api/activities` | Private |
| Activities | GET | `/api/activities` | Private |
| Diet | POST | `/api/diets` | Private |
| Diet | GET | `/api/diets` | Private |
| Recommendations | POST | `/api/recommendations` | Private |
| Recommendations | GET | `/api/recommendations` | Private |

---

See **API_ENDPOINTS.md** for detailed documentation of each endpoint with inputs/outputs.