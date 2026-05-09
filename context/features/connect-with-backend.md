Use `NEXT_PUBLIC_API_BASE_URL` for env var (Next.js convention)

- API client must match backend Response format: `{ code, message, data }`
- Connection hook polls every 30 seconds (reasonable interval, not excessive)
- Status indicator: green pulse = connected, yellow pulse = reconnecting, red = disconnected
- Show latency in ms when connected (useful performance metric)

`admin/components/admin/admin-header.tsx` - Add connection status indicator 2. `admin/.env.local` - Environment configuration with API URL 3. `admin/lib/api-client.ts` - Centralized API client with error handling 4. `admin/hooks/use-connection-status.ts` - Connection polling hook (30s interval) 5. `admin/components/admin/connection-status.tsx` - Visual status indicator (green/yellow/red dot)

### Frontend

- Configure API base URL via environment variable
- Create centralized API client utility
- Create connection status hook with polling
- Create visual connection status indicator component
- Integrate status indicator in dashboard header
