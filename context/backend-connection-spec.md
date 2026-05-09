# Backend Connection + Connection Status Display

## Overview

Connect admin frontend with FastAPI backend and display connection status indicator in dashboard header. Backend needs CORS configuration and health endpoint for frontend to monitor connectivity.

## Requirements

### Backend

- Add CORS middleware to FastAPI for frontend communication
- Create public health endpoint that checks database and Redis connectivity
- Return connection status and latency metrics

### Frontend

- Configure API base URL via environment variable
- Create centralized API client utility
- Create connection status hook with polling
- Create visual connection status indicator component
- Integrate status indicator in dashboard header

## Files to Create

### Frontend

2. `admin/.env.local` - Environment configuration with API URL
3. `admin/lib/api-client.ts` - Centralized API client with error handling
4. `admin/hooks/use-connection-status.ts` - Connection polling hook (30s interval)
5. `admin/components/admin/connection-status.tsx` - Visual status indicator (green/yellow/red dot)

## Files to Modify

1. `src/main.py` - Add CORS middleware and register health router
2. `admin/components/admin/admin-header.tsx` - Add connection status indicator

## Key Gotchas

### Backend

- CORS middleware must be added AFTER `app = FastAPI(...)` creation
- Use `settings.cors_origins_list` from config (already exists)
- Health endpoint must be PUBLIC (no authentication required)
- Database check: `await db.execute(text("SELECT 1"))`
- Redis check: use existing `StockRedisClient.ping()` method

### Frontend

- Use `NEXT_PUBLIC_API_BASE_URL` for env var (Next.js convention)
- API client must match backend Response format: `{ code, message, data }`
- Connection hook polls every 30 seconds (reasonable interval, not excessive)
- Status indicator: green pulse = connected, yellow pulse = reconnecting, red = disconnected
- Show latency in ms when connected (useful performance metric)

## Environment Variables

```
# Frontend (admin/.env.local)
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Testing

### Backend CORS

1. Start backend: `uv run uvicorn src.main:app --reload --port 8000`
2. Start frontend: `pnpm dev`
3. Frontend should call backend without CORS errors

### Health Endpoint

1. Call `curl http://localhost:8000/health`
2. Should return JSON with status, database, redis, latency_ms, timestamp
3. Stop Redis - status should show "degraded"
4. Stop database - status should show "unhealthy"

### Connection Status Indicator

1. Both frontend and backend running - shows green "Connected" with latency
2. Stop backend - shows red "Disconnected" with "Retry" button
3. Click Retry or wait - reconnects when backend restarts

## References

- CORS config exists in `src/config.py` (cors_origins_list)
- Redis client ping method: `src/clients/redis_client.py`
- Current mock data location: `admin/lib/mock-data.ts`
