# TokenShelf Design System

## Visual Theme

A calm, bright, utility-first directory built on Tailwind CSS + shadcn/ui primitives. The interface stays quiet so offers are easy to compare; the one bold element is the hero: a full-bleed deep-indigo band where real offer passes stand on a lit shelf line, making the TokenShelf metaphor literal. A true dark theme mirrors the light one, toggled from the header and remembered by `next-themes` (system preference respected, no flash).

## Stack

- Tailwind CSS 3.4 (`darkMode: "class"`), `tailwindcss-animate`, PostCSS.
- shadcn/ui primitives vendored in `app/components/ui/`: button, badge, card, input, sheet (mobile nav), dropdown-menu (theme toggle), skeleton.
- Component styles are Tailwind utilities in JSX; `globals.css` holds only tokens, base styles, the `.shell` layout primitive, and the icon base class.
- `lib/utils.ts` provides `cn()` (clsx + tailwind-merge).

## Color Strategy

Semantic tokens as CSS variables (`H S% L%`), light + dark, defined in `app/globals.css`.

- Light: paper `hsl(220 25% 97%)`, card white, ink `hsl(226 28% 12%)`, secondary text `hsl(222 12% 42%)`, borders `hsl(220 15% 89%)`.
- Primary: refined indigo `hsl(235 71% 54%)` (bright `hsl(233 88% 67%)` in dark, with dark foreground on tinted chips).
- Hero band: `hsl(232 45% 15%)` light / `hsl(231 30% 10%)` dark; bento tiles sit slightly lighter on the band, with the lit shelf line under the passes.
- Semantic: success green (confirmed + daily-login badges), warning amber (unavailable offers), provider tone chips in five muted hues (blue/violet/green/orange/slate) driven by `--tone-*` variables that brighten in dark mode.
- Numbers use `tabular-nums`.

## Typography

Bricolage Grotesque for display (hero, headings, reward amounts, wordmark) with DM Sans for body and UI, via `next/font`. Hero headline scales fluidly (`clamp(38px, 4.6vw, 72px)`), page headings `clamp(28px, 3.2vw, 40px)`, section headings `clamp(22px, 2.2vw, 30px)`. Body 14–15px with relaxed leading. Monospace is reserved for redeem codes, API addresses, and CLI snippets. No ALL-CAPS eyebrow labels.

## Layout

Full-width fluid layout; content spans the viewport with scaling gutters (`.shell = calc(100% - clamp(36px, 5vw, 96px))`). No max-width caps anywhere. Header is sticky with a blurred translucent card surface; below `md` it collapses into a left Sheet with all navigation.

- **Homepage:** a bento hero on the deep-indigo band — headline tile (spans two rows), "On the shelf" tile with three compact offer passes standing on a lit shelf line, and a "Browse by model" tile of logo chips — then featured cards with tone-tinted reward panels, the "More offers" rows inside a rounded panel on a full-width tinted band, roomy category tiles, two-column FAQ rows, and an indigo submit banner that bookends the hero.
- **Browse:** sticky left filter sidebar on `lg+` (search, category list with counts, model-family chips, reset) stacking into chip rows on mobile; results column with a bordered toolbar and pinned-count card grids `1 / sm:2 / xl:3 / 2xl:4 / 3xl:5` (`3xl: 1920px`), never auto-fit. List view is the default ≤ 767px.
- **Detail pages:** a full-width deep-indigo offer band (identity, title, reward, Visit/Save actions) over content sections with a sticky facts card. Docs/methodology/about: sticky heading rail + wide content column. Footer: brand left, links center, copyright right, stacking on mobile.

## Components

- shadcn Button (default/secondary/outline/accent/ghost, sm/default/lg/icon), min touch target 44px, press scale, visible focus rings everywhere.
- Offer cards: provider mark, reward in display type, description, model-family logos, badges, hairline footer; hover lift with border shift (motion-safe only).
- Compact offer rows for larger collections: 4-column grid on desktop, stacked grid-areas layout on phones.
- Directory: search with clear button, category + model filter chips (`aria-pressed`), native sort select, card/list view toggle, FLIP reordering, dashed empty state.
- Badges: verification (confirmed/partial/community), daily-login, unavailable — always icon + text, never color alone.
- Copyable code fields with status feedback; numbered claim steps; linked sources with hostnames.

## Motion

Motion makes the quiet interface feel responsive: one orchestrated hero entrance (tiles staggered ~70ms), one-time scroll reveals via IntersectionObserver (`data-reveal`, ≤150ms stagger), hover lifts and arrow nudges at 160–300ms with `cubic-bezier(0.22,1,0.36,1)`. Animate transform and opacity only. All motion is gated behind `prefers-reduced-motion`; content is never hidden behind animation.

## Accessibility

4.5:1 contrast in both themes, visible focus rings on every interactive element, skip link, semantic landmarks, `aria-pressed` filters, live regions for result counts and copy feedback, labeled icon buttons, focus-trapped mobile Sheet, and `env(safe-area-inset-*)` padding on header. No horizontal scroll from 320px up; grids re-pin at each breakpoint.
