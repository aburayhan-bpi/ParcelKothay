## UI Rules

- Always add the `hover:cursor-pointer` class to all buttons and clickable elements that has link/url to ensure a pointer cursor is displayed on hover.

## Styling Rules

- **NEVER use arbitrary bracketed Tailwind values** when a canonical utility class exists. This is a strict prohibition.
  - Incorrect: `h-[16px]`, `w-[18px]`, `rounded-[16px]`, `p-[3px]`, `text-[13px]`, `w-[42px]`, `mt-[-4px]`
  - Correct: `h-4`, `w-4.5`, `rounded-2xl`, `p-1` (or `p-0.5`), `text-xs` (or `text-sm`), `w-10.5`, `-mt-1`
  - *Always check if Tailwind has a built-in spacing or sizing variable for your value (e.g. 1 unit = 4px) before using brackets.*
- Never use hardcoded color values (e.g., `bg-[#121212]`). Always use the CSS variables defined in `globals.css` via Tailwind classes (e.g., `bg-background`, `text-primary`). If a new color is needed, add it to `globals.css` (and Tailwind configuration if necessary) first, then use its semantic class name.

## Communication Rules

- Avoid overusing bold text and excessive formatting. Keep your responses natural, concise, and human-like. Do not act like a robotic AI highlighting every keyword.

## Architecture & Folder Structure

- **React Hydration / Effects:** NEVER use synchronous state updates inside an effect for hydration fixes (e.g., `useEffect(() => setMounted(true), [])`). This causes cascading renders and triggers strict linter errors. Instead, rely on `if (typeof window === 'undefined') return null;` or `typeof document === 'undefined'` to handle SSR safety for portals and components.
- **Images:** Always use Next.js's `<Image>` component (`import Image from 'next/image'`) instead of native `<img>` tags for optimized image loading.
- Dashboard page sections and widgets (e.g., `TopOpportunities`, `DailyAIOutlook`) must be highly modularized within their specific route directories like `src/components/dashboard/pages/user/dashboard/`.
- The main page layout wrapper (e.g., `UserDashboardHome.tsx`) should act as an orchestrator, using CSS grids to arrange these modular sections.
- Reusable shared UI components (e.g., `AssetCard.tsx`) must be kept separately in `src/components/shared/` to maintain clean separation of concerns.

## Prototyping & Data

- When creating new UI sections, simulate real-world data by creating clean, structured JSON arrays inside the section file and mapping over them to render UI cards.

## Animations

- Prioritize using `framer-motion` for UI animations instead of raw CSS or Tailwind transitions. Keep animations minimal, subtle, and premium (e.g., `whileHover={{ scale: 1.01 }}`, staggered `initial={{ opacity: 0, y: 10 }}` entry effects, and subtle spring physics for icons).

## Layout & Responsiveness

- Avoid fixed pixel widths (e.g., `w-[150px]`) and negative horizontal margins (`-mx-4`) that cause horizontal scrolling on mobile devices.
- Always build flex layouts defensively: use proportional flex sizing (`flex-1`, `flex-[2]`), apply `min-w-0` to flex children to allow shrinking, and use `truncate` on text elements that might grow unpredictably.
