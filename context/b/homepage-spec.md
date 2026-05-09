# Homepage Spec

## Overview

Create the marketing homepage at `/` based on the prototype in `prototypes/homepage/`. The page should introduce DevStash, showcase features, display pricing, and convert visitors to users.

## Route

- `/` — Homepage (public, no auth required)
- Redirect authenticated users from `/` to `/dashboard`

## Component Structure

### Server Components
- `src/app/page.tsx` — Main page, imports sections
- `src/components/homepage/HeroSection.tsx` — Hero content (static)
- `src/components/homepage/FeaturesSection.tsx` — Feature cards grid
- `src/components/homepage/AISection.tsx` — AI feature showcase
- `src/components/homepage/CTASection.tsx` — Call to action
- `src/components/homepage/Footer.tsx` — Footer links

### Client Components
- `src/components/homepage/Navbar.tsx` — Fixed nav with scroll effect, mobile menu
- `src/components/homepage/HeroVisual.tsx` — Chaos animation + dashboard preview
- `src/components/homepage/PricingSection.tsx` — Pricing cards with monthly/yearly toggle
- `src/components/homepage/ScrollFade.tsx` — Intersection observer fade-in wrapper

## Sections

### 1. Navbar
- Fixed position, transparent background, blur backdrop
- Logo (svg) + "DevStash" text → links to `/`
- Nav links: Features → `#features`, Pricing → `#pricing`
- Auth buttons: "Sign In" → `/sign-in`, "Get Started" → `/register`
- Mobile: hamburger menu opens Sheet with nav links and buttons
- Scroll effect: background opacity increases on scroll

### 2. Hero Section
- Title: "Stop Losing Your Developer Knowledge" with gradient text
- Subtitle explaining the value proposition
- CTAs: "Get Started Free" → `/register`, "Watch Demo" (outline style, play icon)
- HeroVisual component below (chaos animation → arrow → dashboard mock)

### 3. Hero Visual (Client Component)
- Left: "Your knowledge today..." container with floating/bouncing icons (Notion, GitHub, Slack, VS Code, browser tabs, terminal, text file, bookmark)
  - Icons drift with wall bounce physics
  - Mouse cursor repulsion effect
  - Use requestAnimationFrame, cleanup on unmount
- Center: Animated arrow with pulse effect
- Right: "...with DevStash" dashboard mock with colored cards
- On mobile (`<= 1024px`): stack vertically, rotate arrow 90deg, simplify animation

### 4. Features Section
- Section title: "Everything in One Place"
- 6 feature cards in 3-column grid (responsive: 2-col on tablet, 1-col on mobile)
- Each card: colored top border, icon, title, description
- Item types with accent colors:
  - Code Snippets (blue `#3b82f6`)
  - AI Prompts (amber `#f59e0b`)
  - Commands (cyan `#06b6d4`)
  - Notes & Docs (green `#22c55e`)
  - Files & Docs (gray `#64748b`)
  - Smart Links (indigo `#6366f1`)
- Cards have hover effect: translate up + shadow

### 5. AI Section
- Two-column layout (stack on mobile)
- Left: "PRO FEATURE" badge, title, description, checkmark list of AI capabilities
- Right: Code editor mock with macOS dots, TypeScript code, and "AI Generated Tags" section
- Use `ScrollFade` wrapper for fade-in animation

### 6. Pricing Section
- Section title: "Simple Pricing"
- Monthly/Yearly toggle with "Save 25%" badge
- Two pricing cards:
  - Free: $0, 50 items, 3 collections, basic types, instant search, disabled: file uploads, AI features
  - Pro: $8/mo or $6/mo (yearly), unlimited items/collections, file uploads, AI features, export
- Pro card has featured styling (blue border, "Most Popular" badge)
- CTA buttons: "Get Started" → `/register`

### 7. CTA Section
- Title: "Ready to Organize Your Knowledge?"
- Subtitle
- Single CTA button → `/register`
- Gradient background (bg-secondary to bg-primary)

### 8. Footer
- Left: Logo + tagline
- Right: 3 columns of links (Product, Resources, Company)
- Bottom: Copyright
- Links: Features → `#features`, Pricing → `#pricing`, others placeholder to `/`

## Styling

- Dark theme with CSS variables from prototype
- Use Tailwind classes for layout, spacing, typography
- Custom colors via Tailwind v4 `@theme` in globals.css if needed
- Item type accent colors from `src/lib/icons.ts`
- Buttons use shadcn/ui Button component variants

## Interactions

### Scroll Fade Animation
- `ScrollFade` component wraps sections that should fade in
- Uses IntersectionObserver with 0.1 threshold
- Adds `opacity-0 translate-y-5` initially, transitions to visible when in viewport

### Pricing Toggle
- React state for `isYearly`
- Toggle updates price display ($8 → $6) and billing note

### Chaos Animation
- Canvas-free, DOM-based animation with requestAnimationFrame
- Physics: velocity, wall bounce, mouse repulsion
- Simplified floating animation on mobile
- Proper cleanup on component unmount

### Navbar Scroll
- Track scroll position with `useState` and scroll event listener
- Add background opacity class when `scrollY > 50`

## Redirect Logic

In `src/app/page.tsx`:
```tsx
const session = await getServerSession(authOptions);
if (session) {
  redirect('/dashboard');
}
// Otherwise render homepage
```

## References

- `prototypes/homepage/index.html` — Structure and content
- `prototypes/homepage/styles.css` — Colors, layout, responsive breakpoints
- `prototypes/homepage/script.js` — Animation logic for chaos icons, scroll fade, navbar scroll, pricing toggle
- `src/lib/icons.ts` — Shared icon map and colors
- `context/project-overview.md` — Pricing details and feature list
