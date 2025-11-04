# Database Setup Guide

## Quick Fix for "Database connection failed" Error

Your backend is showing "Database connection failed" because PostgreSQL isn't running. Here's how to fix it:

### Option 1: Using Homebrew (macOS)

1. **Install PostgreSQL** (if not already installed):
   ```bash
   brew install postgresql@14
   ```

2. **Start PostgreSQL service**:
   ```bash
   brew services start postgresql@14
   ```

3. **Create the database**:
   ```bash
   createdb idea_holiday
   ```

4. **Apply the schema**:
   ```bash
   psql -d idea_holiday -f database/schema.sql
   ```

### Option 2: Using Docker (Recommended - Easy)

1. **Create a docker-compose.yml** (see below)
2. **Start database**:
   ```bash
   docker-compose up -d
   ```
3. **Apply schema**:
   ```bash
   docker exec -i idea-holiday-db psql -U postgres -d idea_holiday < database/schema.sql
   ```

### Option 3: Manual PostgreSQL Setup

1. **Start PostgreSQL** (varies by OS):
   - macOS: `brew services start postgresql@14`
   - Linux: `sudo systemctl start postgresql`
   - Windows: Start PostgreSQL service from Services

2. **Create database**:
   ```bash
   psql -U postgres
   CREATE DATABASE idea_holiday;
   \q
   ```

3. **Apply schema**:
   ```bash
   psql -U postgres -d idea_holiday -f database/schema.sql
   ```

## Verify Database Connection

After starting PostgreSQL, test the connection:

```bash
psql -U postgres -d idea_holiday -c "SELECT 1;"
```

If this works, restart your backend:
```bash
cd backend
npm run dev
```

Then check the health endpoint:
```bash
curl http://localhost:4000/health
```

You should see: `{"status":"ok","service":"idea-holiday-backend","db":"ok"}`

## Troubleshooting

- **Port 5432 already in use**: Another PostgreSQL instance might be running. Check with `lsof -i :5432`
- **Permission denied**: Make sure your user has access to PostgreSQL
- **Database doesn't exist**: Run `createdb idea_holiday` or create it manually

