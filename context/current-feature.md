# Backend Health Connection Status

## Status

Not Started

## Goals

### Frontend

- Configure API base URL via environment variable
- Create centralized API client utility
- Create connection status hook with polling
- Create visual connection status indicator component
- Integrate status indicator in dashboard header

## Notes

- Use `NEXT_PUBLIC_API_BASE_URL` for env var (Next.js convention)
- API client must match backend Response format: `{ code, message, data }`
- Connection hook polls every 30 seconds (reasonable interval, not excessive)
- Status indicator: green pulse = connected, yellow pulse = reconnecting, red = disconnected
- Show latency in ms when connected (useful performance metric)

## Files to Create/Modify

1. `admin/.env.local` - Environment configuration with API URL
2. `admin/lib/api-client.ts` - Centralized API client with error handling
3. `admin/hooks/use-connection-status.ts` - Connection polling hook (30s interval)
4. `admin/components/admin/connection-status.tsx` - Visual status indicator (green/yellow/red dot)
5. `admin/components/admin/admin-header.tsx` - Add connection status indicator

## History

- **Initial Setup** -
  Initial Next.js 16 and Tailwind CSS v4 setup completed. Removed default Next.js SVG assets, configured globals.css with Tailwind v4 imports, and set up project documentation (CLAUDE.md, context files). Committed as "chore: initial next.js and tailwind setup" and pushed to GitHub.