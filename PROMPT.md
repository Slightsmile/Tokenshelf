# TokenShelf UI Redesign Prompt

> A complete, self-contained brief for rebuilding the TokenShelf interface on a modern component stack.
> Written to be handed to an engineer or an AI coding agent as-is.

---

## Role

You are the design lead rebuilding **TokenShelf** (`tokenshelf.vercel.app`) — a small, trustworthy directory of free AI credits, token allowances, trials, and tools. The current hand-rolled CSS feels dated. Rebuild the entire interface on **Tailwind CSS + shadcn/ui** with a **light theme (default) + true dark theme (toggle)**, keeping every route, feature, and behavior intact while making the whole product feel modern, calm, and precise.

## Product context (do not violate)

- **Users:** developers, students, and indie builders comparing free AI access. Their job: find an offer, understand its conditions, claim it.
- **Brand personality:** quiet, practical, clear. Modern and friendly. Concise language, useful facts, zero hype.
- **Anti-references:** generic AI-generated landing pages, oversized editorial typography, fabricated statistics, decorative dashboards, non-working controls, gradient-wash decoration, ALL-CAPS eyebrow labels above every heading.
- **Information honesty:** provider-confirmed vs. community-submitted labels are core to the product; never blur them. Featured offers always precede other offers.
- **The one bold element:** the hero "shelf" — a deep-indigo band where real offers sit as tilted passes on a lit shelf line. It makes the TokenShelf metaphor literal. Keep and refine it; everything else stays quiet.

## Stack & architecture

- Next.js 14 App Router, React 18, TypeScript. Preserve all existing routes, `lib/` data, metadata, JSON-LD, and SEO.
- **Tailwind CSS 3.4** (`darkMode: "class"`), `tailwindcss-animate`, PostCSS.
- **shadcn/ui** primitives, vendored in `app/components/ui/`: `button` (cva variants), `badge`, `card`, `input`, `sheet` (mobile nav), `dropdown-menu` (theme toggle), `separator`, `skeleton`. Add `cn()` in `lib/utils.ts` (clsx + tailwind-merge).
- **next-themes** (`attribute="class"`, `defaultTheme="system"`, `enableSystem`) + `suppressHydrationWarning` on `<html>`; toggle in the header, persisted, no flash.
- Fonts stay: **Bricolage Grotesque** (display) + **DM Sans** (body/UI) via `next/font`. Monospace (system stack) only for redeem codes, API base URLs, and CLI snippets.
- Component styles live in JSX as Tailwind utilities. `globals.css` holds only: Tailwind directives, token CSS variables, base element styles, the `.shell` layout primitive, and the icon base class. No component-specific class blocks.

## Design tokens

Define as shadcn-style CSS variables (`H S% L%`), light + dark. Values below are the contract; tune ±2% only if contrast requires it.

### Light (default)
| Token | Value | Use |
|---|---|---|
| `--background` | `220 25% 97%` | Page: cool paper white |
| `--foreground` | `226 28% 12%` | Ink, near-black blue |
| `--card` | `0 0% 100%` | Cards, inputs, header |
| `--card-foreground` | `226 28% 12%` | |
| `--muted` | `220 18% 94%` | Hover fills, skeletons |
| `--muted-foreground` | `222 12% 42%` | Secondary text, ≥4.5:1 on white |
| `--primary` | `235 71% 54%` | Actions, links, focus — refined indigo |
| `--primary-foreground` | `0 0% 100%` | |
| `--accent` | `235 65% 95%` | Soft indigo tint (selected chips, icon tiles) |
| `--accent-foreground` | `235 60% 42%` | |
| `--secondary` | `220 18% 93%` | Secondary button fill |
| `--border` | `220 15% 89%` | Hairlines, card edges |
| `--input` | `220 15% 86%` | Input borders |
| `--ring` | `235 71% 54%` | Focus rings |
| `--success` | `160 84% 28%` | "Confirmed" + daily-login badges |
| `--warning` | `38 92% 34%` | "Unavailable"/deadline badges |
| `--hero` | `232 45% 15%` | Hero band: deep indigo |
| `--hero-foreground` | `220 25% 96%` | Text on hero |
| `--hero-muted` | `224 18% 74%` | Muted text on hero |

### Dark
| Token | Value |
|---|---|
| `--background` | `228 22% 7%` |
| `--foreground` | `220 22% 93%` |
| `--card` | `227 18% 10.5%` |
| `--muted` | `226 14% 15%` |
| `--muted-foreground` | `220 12% 66%` |
| `--primary` | `233 88% 67%` (on `--primary-foreground: 228 30% 9%`) |
| `--accent` | `232 40% 18%`, `--accent-foreground: 232 80% 78%` |
| `--secondary` | `226 14% 16%` |
| `--border` | `226 12% 18%` |
| `--input` | `226 12% 21%` |
| `--ring` | `233 88% 67%` |
| `--success` | `158 64% 52%` |
| `--warning` | `40 90% 60%` |
| `--hero` | `231 30% 10%` (band reads as a raised panel; add a faint indigo radial glow behind the shelf only) |
| `--hero-foreground` | `220 25% 95%`, `--hero-muted: 222 15% 70%` |

- Radius system: `--radius: 0.75rem`; buttons/inputs `rounded-lg` (10px), cards `rounded-xl` (12px) + `rounded-2xl` (16px) for hero passes and panels. Do not use one radius everywhere.
- Shadows: single soft ambient (`0 1px 2px rgb(0 0 0 / 0.04)` at rest on cards); hero passes get one layered lift shadow. No shadow under everything.
- Provider tone chips (blue/violet/green/orange/slate) keep their five muted hues, re-tuned for dark with `dark:` variants.
- Numbers (amounts, counts, code) use `tabular-nums`.

## Layout system

- **Full-width, fluid.** Content spans the viewport with scaling gutters: `.shell = width: calc(100% - clamp(36px, 5vw, 96px)); margin-inline: auto;`. **No max-width caps anywhere** — not even moderate ones. Long-form reading uses full-width sections, not a narrow centered column.
- **Pinned grid columns** (no auto-fit): browse results with sidebar are `grid-cols-1` → `sm:grid-cols-2` → `xl:grid-cols-3` → `2xl:grid-cols-4` → `3xl:grid-cols-5` (`3xl: 1920px`). Homepage featured grid: 3 cards pinned (`lg:grid-cols-3`). Category tiles: 2/4 pinned. Whitespace must distribute symmetrically left/right.
- Homepage order (fixed): **bento hero** (headline tile spanning two rows + "On the shelf" tile with three compact offer passes over a shelf line + "Browse by model" tile linking to filtered browse) → featured offers (cards with tone-tinted reward panels) → "More offers" list inside a rounded panel on a full-width tinted band → category tiles → two-column FAQ rows → indigo submit banner (bookends the hero band).
- Offer directory (**browse**): sticky left filter sidebar on `lg+` (search, vertical category list with counts, model-family chips, reset action) that stacks into wrapped chip rows on mobile; results column with a bordered toolbar (live count, sort select, card/list toggle) and pinned-count card grids. List view is the default ≤ 767px, cards above.
- Offer detail: a **full-width deep-indigo offer band** — back link, provider identity + verification badges, display title, description, then a hairline-divided action row with the reward, model logos, white "Visit provider" button and Save action — followed by content sections and a sticky facts card (code, facts list). On mobile the band stacks and both actions sit side by side. Docs/methodology/about: sticky heading rail (`lg:grid-cols-[minmax(200px,320px)_minmax(0,1fr)]`) collapsing to stacked headings on mobile.
- Header: sticky, blurred translucent card background, hairline border. On `< md` collapse into a hamburger opening a **Sheet** (left drawer, 300px) containing nav links, saved, submit — plus the theme toggle stays visible in the bar. Body no longer pads for a fixed header.
- Footer: brand + tagline left, nav center, copyright right; wraps to a column on mobile.

## Component specs

- **Header:** wordmark (three-bar shelf mark + "TokenShelf."), center links (Offers, Categories, API docs, How it works) with animated underline for current page, right: theme toggle (single Sun/Moon button — one click flips light ↔ dark), Saved link with count badge, "Submit an offer" secondary button.
- **Hero (bento):** deep-indigo band holding three rounded tiles. Headline tile: `clamp(38px, 4.6vw, 72px)` display headline "More AI. / Less spend." with the second line in bright accent, intro, white search pill with indigo submit, and the offers count. Shelf tile: "On the shelf" header with three compact offer passes (provider chip, amount, model logos, daily-login badge, arrow tile) standing on a lit shelf-board line. Model tile: "Browse by model" grid of logo chips linking to `/browse?model=…`. Tiles enter with a light stagger.
- **Offer card:** provider mark (tone chip) + name + category + save bookmark; **reward inside a tone-tinted panel** in display type (26px, 30px featured); description; model-family logo row; deadline/daily badges; hairline-separated footer with verification label + "View offer →". Hover: -4px lift + border shift, 200ms. Featured variant: larger padding, larger mark and reward.
- **Offer row:** grid `1.35fr / 1fr / 0.9fr / 96px` on desktop (provider+title, reward, model logos, actions), collapses to a stacked layout under `sm`. Rows sit inside a rounded panel with an internal header bar on the homepage band.
- **Directory (browse):** sticky sidebar filters on desktop — search with clear button, vertical category list (`aria-pressed`, counts), model-family chips with logos (horizontal scroll on phones), reset button; results toolbar with live count + native sort select + card/list view toggle; animated FLIP reorder between views (`MotionResults`); dashed empty state. List view is the default ≤ 767px, cards above.
- **Detail page:** full-width deep-indigo band (back link, provider row with mark/verification, display title, intro, hairline action row: reward + model logos + white Visit button + Save), then content sections: What's included (check list), How to claim (numbered steps), Referrals, Models & access (chips + copy field), Good to know, Sources (hostnames shown); sticky facts card beside content (code field, facts list). Notices as tinted callouts.
- **Forms (submit):** labeled inputs (never placeholder-only), 2-col grid on `sm+`, textarea for instructions, inline error with `role="alert"`, submit button with busy state, success panel with copyable template. Tips as a bordered aside.
- **Badges:** verification (confirmed = success tint, partial = neutral, community = outline), daily-login (success tint), unavailable (warning tint).
- **Buttons:** default (indigo, white text), secondary (muted fill), outline, ghost; sizes sm/default/lg/icon. Min touch target 44px on coarse pointers. Press: scale 0.97. Focus: 2px ring + offset.

## Responsive contract (any device)

- Breakpoints: Tailwind defaults (`sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536`); test 320, 390, 768, 1024, 1440, 1920, 2560.
- **No horizontal scroll at any width.** Fluid gutters; grids re-pin at each breakpoint (browse: 5 pinned columns at ≥1920, 4 at ≥1536, never auto-fit).
- Phones: single-column everything, sheet navigation, list-view directory default, sidebar becomes stacked chip groups, model chips scroll in one line, bento hero tiles stack, form single column, footer stacks.
- Tablets (`md`–`lg`): 2-column grids, nav fully visible, hero still 2-up ≥ `lg` only.
- Respect `env(safe-area-inset-*)` on the header and hero padding for notched devices.
- Touch targets ≥ 44×44, 8px+ spacing between adjacent targets.

## Accessibility (non-negotiable)

- Contrast ≥ 4.5:1 body text, ≥ 3:1 large text and UI borders, in **both themes** (the muted-foreground and dark-mode tokens above are pre-checked).
- Visible `:focus-visible` ring on every interactive element; never remove outlines. Skip link preserved. Focus is moved to the submit success heading; mobile Sheet traps focus and closes on Escape/overlay.
- All icon-only buttons have `aria-label`; filters use `aria-pressed`; live regions for result counts and copy feedback; alt text on model logos; badges never rely on color alone (icon + text).
- `prefers-reduced-motion`: no reveals, no parallax, no FLIP, instant anchors.

## Motion

- One orchestrated hero entrance (copy children staggered ~60ms, shelf 120ms later). Scroll reveals via IntersectionObserver (`data-reveal`, ≤150ms stagger, 0.45→1 opacity, 14px rise, once).
- Interactions 160–240ms with `cubic-bezier(0.22,1,0.36,1)`; transform/opacity only. Hover lifts on cards/passes; arrow nudge on links. No perpetual loops, no width/height animation.

## QA checklist (all must pass)

1. `npm run build` clean (typecheck included).
2. Every route renders correctly at 320 / 390 / 768 / 1024 / 1440 / 1920 / 2560 px.
3. Light and dark themes both pass contrast; toggle persists and honors system preference; no flash on load.
4. Keyboard-only walkthrough: tab order logical, sheet and focus rings work, save toggle reachable.
5. All existing behavior intact: search, filters, sort, view toggle, save/unsave + storage events, copy fields, submit form states, featured ordering, verification labels.
6. `prefers-reduced-motion` kills all movement; content never hidden behind animations.
7. No layout shift on fonts/images; model logos sized intrinsically.
