# Backend - Nest.js API

Nest.js backend application with PostgreSQL database, JWT authentication, and RESTful APIs.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=codiste_db
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
PORT=3000
FRONTEND_URL=http://localhost:3001
```

3. Create PostgreSQL database:
```sql
CREATE DATABASE codiste_db;
```

4. Run the application:
```bash
npm run start:dev
```

## API Endpoints

See main README.md for complete API documentation.
