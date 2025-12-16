# Quick Setup Guide

## Prerequisites

- Node.js (v16+)
- PostgreSQL database
- npm or yarn

## Backend Setup

1. **Navigate to backend directory:**

```bash
cd backend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Create `.env` file:**

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=practical-task-db
JWT_SECRET=practical-task-secret-key
JWT_EXPIRES_IN=7d
PORT=3000
FRONTEND_URL=http://localhost:3001
```

4. **Create PostgreSQL database:**

```sql
CREATE DATABASE practical-task-db;
```

5. **Start backend:**

```bash
npm run start:dev
```

Backend runs on: `http://localhost:3000`

## Frontend Setup

1. **Navigate to frontend directory:**

```bash
cd frontend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Create `.env` file (optional):**

```env
REACT_APP_API_URL=http://localhost:3000
```

4. **Start frontend:**

```bash
npm start
```

Frontend runs on: `http://localhost:3001` (or 3000 if available)

## Testing the Application

1. **Register a new user:**

   - Go to `/register`
   - Fill in name, email, and password
   - Submit

2. **Login:**

   - Go to `/login`
   - Enter credentials
   - You'll be redirected to posts page

3. **Create a Post:**

   - Click "Create Post" button
   - Fill in title, description, and image URL
   - Submit

4. **Like a Post:**

   - Click the "Like" button on any post
   - See the like count and recent likers

5. **Manage Users:**
   - Go to `/users` (requires authentication)
   - View, search, create, edit, and delete users
   - Use pagination to navigate through users

## API Testing

You can test the APIs using tools like Postman or curl:

### Register

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Posts

```bash
curl http://localhost:3000/posts
```

### Create Post (requires token)

```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"My Post","description":"Post description","image":"https://example.com/image.jpg"}'
```
