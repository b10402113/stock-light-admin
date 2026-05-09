# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Context Files

Read the following to get the full context of the project:

- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md
- @context/api-document.md

## Project Overview

Admin dashboard frontend for StockLight - a stock price notification service. This Next.js application provides UI for managing users, stocks, subscriptions, plans, and system health monitoring.
This dashboard is used for admin to manage the system, use backend api for all CRUD operations.

## Hard rule

- **Do not touch or add any backend code**

## Tech Stack

- **Framework**: Next.js 16 with React 19 (App Router)
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS 4 with CSS variables for theming
- **Charts**: Recharts
- **Data Tables**: TanStack React Table
- **Forms**: React Hook Form + Zod validation
- **Package Manager**: pnpm

## Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Run production server
pnpm start

# Run linting
pnpm lint
```

## Architecture

### Directory Structure

- `app/` - Next.js App Router pages (each route is a directory)
- `components/admin/` - Admin-specific components (layout, sidebar, header, data-table, stats-card)
- `components/ui/` - shadcn/ui components (auto-generated, do not modify directly)
- `lib/` - Utilities and mock data
- `hooks/` - Custom React hooks

### Path Aliases

- `@/` maps to root directory (configured in tsconfig.json)
- Import UI components as `@/components/ui/button`
- Import admin components as `@/components/admin/admin-layout`

### Page Patterns

Each page uses the `AdminLayout` wrapper component:

```tsx
import { AdminLayout } from "@/components/admin/admin-layout";

export default function Page() {
  return (
    <AdminLayout title="Page Title" description="Page description">
      {/* page content */}
    </AdminLayout>
  );
}
```

### Component Conventions

- All page components are `"use client"` (client components)
- Admin layout provides collapsible sidebar navigation
- Use shadcn/ui components for consistent styling
- Toast notifications via `sonner` (import from `sonner`, use `toast.success()` / `toast.error()`)

## Mock Data

Currently uses mock data from [lib/mock-data.ts](lib/mock-data.ts). Core types:

- `User` - User accounts with subscription status and quota
- `Stock` - Stock symbols with calculated indicators (RSI, KD, MACD)
- `Subscription` - Alert configurations with trigger conditions
- `Notification` - Notification records with send status
- `Plan` - Subscription plans with pricing

## Styling

- CSS variables defined in [app/globals.css](app/globals.css) using oklch color space
- Dark mode supported via `.dark` class variant
- Use `cn()` utility from [lib/utils.ts](lib/utils.ts) for conditional class merging
- Semantic color variables: `--background`, `--primary`, `--destructive`, `--success`, `--warning`

## shadcn/ui

Add new components via CLI:

```bash
pnpm dlx shadcn@latest add [component-name]
```

Configuration in [components.json](components.json):

- Style: new-york
- Base color: neutral
- Icon library: lucide

## Backend Integration

Backend API runs on port 8000 (FastAPI). See parent directory [../CLAUDE.md](../CLAUDE.md) for backend architecture and API structure. When connecting to real API:

- Backend uses domain-driven module structure: `users/`, `stocks/`, `subscriptions/`
- All list endpoints use Keyset Pagination (cursor-based), not OFFSET
- Soft delete only - no hard deletes in backend

## 🎨 UI/UX Guidelines

### Design Principles

- Clean, minimalist, reading-focused
- Light mode dominant with a warm beige/earthy background
- Crisp typography, high legibility, generous whitespace
- Soft rounded corners for cards, pill-shaped tags, and flat buttons
- Reference: Medium, Substack, Notion (Light Mode), modern knowledge blogs
- Emoji-prefixed category tags and a subtle brushstroke/ink wash background texture

### Design References

- [Notion](https://notion.so) - Clean organization
- [Linear](https://linear.app) - Modern dev aesthetic
- [Raycast](https://raycast.com) - Quick access patterns

## Notes

- TypeScript build errors are currently ignored (next.config.mjs)
- Images are unoptimized (for static deployment compatibility)
- No ESLint config file present - linting uses Next.js defaults
