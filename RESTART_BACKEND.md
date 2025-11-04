# Restart Backend Instructions

The backend needs to be restarted to pick up the new database configuration.

## Steps:

1. **Stop the current backend** (if running):
   - Press `Ctrl+C` in the terminal where `npm run dev` is running
   - Or find and kill the process:
     ```bash
     pkill -f "node src/server.js"
     ```

2. **Restart the backend**:
   ```bash
   cd /Users/jitendramaury/bedding-idea/backend
   npm run dev
   ```

3. **Verify it's working**:
   - Check health endpoint: http://localhost:4000/health
   - Should show: `{"status":"ok","service":"idea-holiday-backend","db":"ok"}`

4. **Test login**:
   - Go to http://localhost:3000/login
   - Use: `admin@example.com` / `Passw0rd!`

## Test Users Created:

- **Admin**: `admin@example.com` / `Passw0rd!`
- **Partner**: `partner@example.com` / `Passw0rd!`
- **Agent**: `agent@example.com` / `Passw0rd!`

