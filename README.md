# krib — Skill Made Visible (Landing Page)

The marketing landing page for **krib**, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Sections

- **Hero** — headline, store CTAs, floating navigation
- **Why krib** — Real Work Score, Secure Payment, Fair Protection
- **How it works** — choose → pay → approve (3 steps)
- **Rules & Fees** — cancellation / no-show policy
- **Warranty** — approve → claim → fair refund
- **Invite & Earn** — referral rewards
- **Footer** — links, channels, company info

## Getting started

```bash
npm install      # if you haven't already
npm run dev      # start the dev server (http://localhost:3000)
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Project structure

Components are organized by **role** so the codebase stays navigable as it grows:

```
src/
  app/
    layout.tsx        # root layout, metadata, Inter font
    page.tsx          # assembles the landing page sections
    globals.css       # Tailwind import + krib brand tokens + component classes
  components/
    icons/            # leaf SVG icon primitives
      index.tsx       #   AppleIcon, PlayIcon
    ui/               # small reusable presentational building blocks
      AppStoreButtons.tsx
    layout/           # structural shell components (appear once per page)
      Navbar.tsx
      Footer.tsx
    sections/         # full-width landing-page content blocks
      Hero.tsx
      WhySection.tsx
      HowItWorks.tsx
      RulesSection.tsx
      WarrantySection.tsx
      InviteSection.tsx
```

**Where things go**

- `icons/` — standalone SVG icons (import via `@/components/icons`).
- `ui/` — generic, reusable widgets used in more than one place (buttons, badges, etc.).
- `layout/` — the app's structural frame: navigation, footer, headers.
- `sections/` — self-contained content sections composed into pages.

When adding new components, import them by their full path, e.g.
`@/components/ui/AppStoreButtons` or `@/components/sections/Hero`.

## Theming

Brand tokens are defined as Tailwind v4 theme variables in `src/app/globals.css`:

| Token                | Value     | Usage                  |
| -------------------- | --------- | ---------------------- |
| `--color-krib-red`   | `#8b1f1f` | `bg-krib-red`, `text-krib-red` |
| `--color-krib-red-dark` | `#6e1818` | button hover state |
| `--color-krib-cream` | `#fdf6ef` | soft backgrounds |
| `--color-krib-pink-soft` | `#fbe6e6` | `.chip-pink` |

Component classes (`.btn-red`, `.chip-pink`, `.hero-bg`) are defined in the same file.

## Hero background

The original design used a photograph at `/images/krib-hero.jpg`. This build ships with a branded
gradient (`.hero-bg` in `globals.css`) so it looks polished with no external asset. To use a real
photo instead, drop it at `public/images/krib-hero.jpg` and swap `.hero-bg` for an `<Image>` in
`src/components/Hero.tsx`.
# proto
# proto
# proto-landing
# proto-dev
# proto-dev
