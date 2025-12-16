# Quick Start Guide

## 🚀 Running the Project

### Step 1: Set Up Database

1. **Create the database:**
```bash
psql -U postgres -c "CREATE DATABASE codiste_db;"
```

Or if you have a different PostgreSQL setup:
```bash
createdb codiste_db
```

### Step 2: Backend Setup

1. **Navigate to backend:**
```bash
cd backend
```

2. **Install dependencies (if not already done):**
```bash
npm install
```

3. **Create `.env` file:**
```bash
cat > .env << EOF
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=codiste_db
JWT_SECRET=your-secret-key-change-in-production-12345
JWT_EXPIRES_IN=7d
PORT=3000
FRONTEND_URL=http://localhost:3001
EOF
```

**Note:** Update `DB_USERNAME` and `DB_PASSWORD` if your PostgreSQL credentials are different.

4. **Start the backend server:**
```bash
npm run start:dev
```

✅ Backend should be running on `http://localhost:3000`

### Step 3: Frontend Setup (New Terminal)

Open a **new terminal window** and:

1. **Navigate to frontend:**
```bash
cd frontend
```

2. **Install dependencies (if not already done):**
```bash
npm install
```

3. **Create `.env` file (optional):**
```bash
echo "REACT_APP_API_URL=http://localhost:3000" > .env
```

4. **Start the frontend:**
```bash
npm start
```

✅ Frontend should open automatically at `http://localhost:3001`

## 🎯 Testing the Application

1. **Open browser:** `http://localhost:3001`

2. **Register a new user:**
   - Click "Register" or go to `/register`
   - Fill in: Name, Email, Password (min 6 characters)
   - Submit

3. **Login:**
   - Use your registered credentials
   - You'll be redirected to the Posts page

4. **Create a Post:**
   - Click "Create Post" button
   - Enter Title, Description, and Image URL
   - Submit

5. **Like Posts:**
   - Click "Like" button on any post
   - See like count and recent likers

6. **Manage Users:**
   - Go to `/users` (requires login)
   - Search, create, edit, delete users
   - Use pagination

## 🔧 Troubleshooting

### Backend Issues

**Database connection error:**
- Check PostgreSQL is running: `pg_isready`
- Verify database exists: `psql -l | grep codiste_db`
- Update `.env` with correct credentials

**Port 3000 already in use:**
- Change `PORT=3000` to another port in `.env`
- Update frontend `.env` with new backend URL

### Frontend Issues

**Cannot connect to backend:**
- Check backend is running on port 3000
- Verify `REACT_APP_API_URL` in frontend `.env`
- Check CORS settings in backend

**Port 3001 already in use:**
- React will automatically use the next available port
- Or set `PORT=3002` before running `npm start`

## 📝 Important Notes

- Backend must be running before frontend can make API calls
- Database tables are created automatically (TypeORM synchronize)
- JWT tokens expire after 7 days (configurable in `.env`)
- All passwords are hashed using bcrypt

## 🛑 Stopping the Servers

- **Backend:** Press `Ctrl+C` in the backend terminal
- **Frontend:** Press `Ctrl+C` in the frontend terminal
