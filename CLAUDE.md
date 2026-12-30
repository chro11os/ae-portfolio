# AE Portfolio

Single-page portfolio for Jaon Ae-dam Gatchalian (motion/graphics/3D designer). Built by Neil Brags Guzman.
Open work lives in [TASKS.md](TASKS.md) — check it before starting, tick items off when done.

## Commands

Package manager is **bun only** — never run npm/yarn/pnpm (`package-lock.json` is gitignored).

```bash
bun install
bun dev             # next dev on :3000
bun run build       # production build — run before calling a change done
bun run lint        # eslint (clean — keep it that way)
bunx tsc --noEmit   # typecheck (clean)
```

No test suite. Verify visually at both `< lg` (mobile) and `>= lg` (desktop) widths.
Headless screenshots: a puppeteer-core script driving the system Chrome against `PORT=3100 bun run start` works well; wait ~2 s for the Preloader, and scroll each section into view first (FadeIn only animates in view).

## Stack

Next.js 16 (App Router) · React 19 · Tailwind v4 (CSS-first, no tailwind.config) · TypeScript strict
Animation: **framer-motion** (imported as `framer-motion`, pulled in transitively by the `motion` package) + plain CSS keyframes (defined as `--animate-*` in `app/globals.css` `@theme`). Smooth scroll: Lenis.
No GSAP — it was removed on purpose. Don't reintroduce it; use framer-motion for scroll/gesture-driven motion and CSS for fire-and-forget animations.

## Layout

```
app/layout.tsx         fonts (Rubik → font-sans, Oswald → font-display), Navbar, Lenis wrapper
app/page.tsx           `sections` array = page order; each wrapped in <div id> (the Navbar's scroll targets)
config/portfolio.ts    ALL site content (text, image paths, links). Edit content here, not in components.
components/pages/<x>/  one folder per section:
    XDesktop.tsx       lg+ layout, fixed h-screen
    XMobile.tsx        < lg layout, flowing height
                       page.tsx pairs them with <Responsive mobile desktop> (components/ui/Responsive.tsx)
                       Landing.tsx and Contact.tsx are single responsive components instead
components/ui/         shared primitives (Section, FadeIn, Button, Typography, Navbar, Responsive, ...)
hooks/                 useInfiniteLoop (unused)
public/works-assets/   gallery images, referenced by path from config
```

## Conventions

- Brand tokens in `app/globals.css` `@theme`: `brand-bg #EBEBEB`, `brand-pink #F04A75`, `brand-text #333`. Use `text-brand-pink` etc., never raw hex.
- Headings: `font-display font-bold uppercase`. Body: `font-sans`.
- Surfaces are 3D, **not glassmorphism**: `surface-raised` (cards, bars, secondary buttons) and `surface-inset` (inputs, active tabs, hover/pressed states, detail wells), defined as `@utility` in `globals.css`. Don't add `backdrop-blur`/`bg-white/NN` glass panels; the only blur left is the dark full-screen overlays (lightbox, PaperViewer). Don't stack `shadow-*` on a surface — it replaces the 3D shadow.
- Every section root is `<Section>`: flowing `min-h-screen` by default, locked to `h-screen` + `overflow-hidden` under the `fit:` variant.
- Custom variants (`globals.css`): `fit:` = lg and at least 38rem tall; `short:` = lg and at most 50rem tall (small laptops), use it to tighten sizes; `nav-open:` = Navbar hovered, tapped open or keyboard-focused.
- Scroll-in animation = wrap in `<FadeIn direction delay>`; it animates once (`once: true`), 0.5 s, and halves the `delay` you pass. Keep motion snappy — the site previously felt slow from long fades, a 2.2 s Lenis glide and a 3.5 s preloader.
- Relative imports (`../../ui/X`) are the norm; `@/` alias exists but is only used once.
- Mobile and desktop are separate components (except Landing and Contact). A change to one section usually needs doing in both.

## Gotchas

- Both mobile and desktop trees are mounted at once and hidden with CSS — state is not shared between them, and effects/ScrollTriggers run twice.
- Images in `public/` are huge (up to 28 MB PNGs, 236 MB total). Always render through `next/image`; a raw `<img>` or CSS `background-image` ships the original file.
- Photography filenames mix `.JPG` and `.jpg` — paths are case-sensitive on Linux/Vercel.
- Education desktop: hovering, focusing or clicking a tree item (a `<button>` in EducationTree) switches the card.
- `data-lenis-prevent` is required on any inner scroll container (see Works grid) or Lenis hijacks the wheel.
- Font variable classes (`rubik.variable`, `oswald.variable`) must stay on `<html>`, not `<body>` — `@theme` resolves `--font-sans`/`--font-display` on `:root`. On `<body>` the site silently falls back to the system font (it did until 2026-09-29).
- Under `fit:`, sections are exactly one screen tall and `fit:py-0` overrides any `py-*` you pass. Taller content gets clipped top *and* bottom, so check at 1024×768 and 1280×620.
- The Navbar is `fixed`, collapsed to one menu button: top-right and opening downward on phones, top-left and opening rightward from `md`. Magnification only runs with a mouse, and skips buttons narrower than 40px (still expanding).
- `BigDisplay` has no default size: always pass a `text-[...]`.
- Never put comments inside a `className` string. Tailwind reads the words as classes (a comment containing "invisible" hid the nav buttons).
- `bg-clip-text` only paints inside the line box, so keep `leading` at 1 or more on gradient headings or the letters get cut off.
