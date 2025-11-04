# Fix: Rate Limit Blocking Admin Login

## Problem
The backend rate limiter is blocking login attempts (429 Too Many Requests).

## Solution Applied
1. **Moved health endpoint before rate limiter** - Health checks are not rate limited
2. **Increased rate limit in development** - 1000 requests per 15 minutes (vs 100 in production)
3. **Excluded auth endpoints from rate limiting** - Login/register won't be blocked

## Action Required: RESTART BACKEND

The backend MUST be restarted for these changes to take effect:

```bash
# Stop the current backend (Ctrl+C in the terminal running npm run dev)

# Restart it:
cd /Users/jitendramaury/bedding-idea/backend
npm run dev
```

## After Restart
1. Wait 10-15 seconds for rate limit window to clear (if still blocked)
2. Try logging in again at http://localhost:3000/login
3. Use: `admin@example.com` / `Passw0rd!`

## Alternative: Clear Rate Limit Cache
If still blocked after restart, the rate limiter uses in-memory storage. Restarting clears it automatically.

