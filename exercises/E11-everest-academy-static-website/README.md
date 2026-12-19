# Everest Academy — School Information Website

Everest Academy is a **fictional independent school** used in Modulifyr's internal
engineering training programme. This repository contains a static public
information website built with **Astro**, designed to help parents and guardians
understand the school, discover its programmes, and take the next step in
admissions.

> **Note:** This is a training project, not a live school website. No admissions
> system is connected, no personal data is collected, and the site must not be
> described as production-ready or as being connected to a live admissions
> system.

## Project objective

The site helps parents and guardians:

1. Understand Everest Academy and its educational offering.
2. Discover available educational programmes.
3. Understand progression between programme stages.
4. Find admissions information without navigating multiple unrelated pages.
5. Identify the correct next step for an admissions enquiry.
6. Access school updates when verified content is available.

The four programme pathways are: **Early Years**, **Cambridge Primary**, **IGCSE**
and **A-Level**.

## Homepage architecture (parent-first editorial layout)

The homepage follows the section order below:

1. **Hero** — navy split layout: headline, one-line summary, admissions and
   programmes actions, student photograph.
2. **About Everest Academy** — a single plain statement of what the school is,
   with a note that programme details are pending confirmation.
3. **Programme pathway** — Early Years → Cambridge Primary → IGCSE → A-Level
   drawn as a rising ascent: numbered stage markers step upward left to right,
   joined by a gold ridge line (a vertical climb on narrow screens). This is the
   page's one signature element; the rest is deliberately quiet.
4. **Educational approach** — rendered only when `approach.ts` has entries.
5. **School life** — full-width campus image with an overlapping text panel
   (details pending confirmation).
6. **Admissions** — four numbered process steps. The enquiry button appears
   only when `PUBLIC_ADMISSIONS_FORM_URL` is set; otherwise a pending notice is
   shown instead of a dead link.
7. **School news** — rendered only when `updates.ts` has entries.
8. **Institutional footer** — programme and section links, copyright.

## Technology stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Astro | ^7.5.2 |
| Language | TypeScript (strict) | via `astro/tsconfigs/strict` |
| Styling | Hand-written CSS (custom properties, Grid/Flexbox) | — |
| Fonts | Playfair Display (editorial headings), Inter (body/UI) | Google Fonts |
| Verification | Playwright (dev dependency) | latest |

No database, no backend, no authentication, no payment processing, and no
frontend framework (React/Vue/etc.) beyond Astro itself.

## Installation

```sh
npm install
```

## Development

Start the dev server (per `AGENTS.md`, use background mode):

```sh
npm run dev          # astro dev
# or, per AGENTS.md:
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status` and
`astro dev logs`.

The site runs at `http://localhost:4321`.

## Build

```sh
npm run build   # astro build → ./dist
npm run preview # astro preview
```

Type-checking:

```sh
npx astro check
```

## Project structure

```
everesr academy/
├── public/
│   ├── favicon.svg          # existing brand-neutral favicon
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── BaseLayout.astro      # shared page structure, metadata, fonts
│   │   ├── Navigation.astro      # responsive navigation + mobile menu
│   │   ├── Footer.astro          # site footer (no fabricated contact info)
│   │   ├── ProgrammeCard.astro   # reusable programme card
│   │   └── SchoolUpdateCard.astro # reusable update card
│   ├── data/
│   │   ├── site.ts        # site metadata + admissions URL config
│   │   ├── programmes.ts  # the 4 programme pathways (content)
│   │   ├── approach.ts    # educational approach (empty, gated)
│   │   └── updates.ts     # school updates (empty, gated)
│   ├── styles/
│   │   └── global.css     # design tokens + base styles
│   └── pages/
│       └── index.astro    # homepage (8-section editorial layout)
├── docs/
│   └── evidence/          # browser verification screenshots
├── .env.example           # environment variable template
├── .env                   # gitignored; do not commit
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

### Reusable components

- **BaseLayout.astro** — `<html>` shell, `<head>` metadata (title, description,
  Open Graph, canonical), Google Fonts preconnect/load, global CSS,
  skip-to-content link, Navigation, main slot, Footer.
- **Navigation.astro** — sticky minimal header with wordmark, desktop links,
  accessible mobile toggle (aria-expanded/controls, Escape to close, closes after
  selection), visible focus states. The "Our approach" and "News" links render
  only when approved approach / update content exists.
- **ProgrammeCard.astro** — one stage of the programme pathway. Accepts a
  `Programme` prop plus optional `step` (marker number) and `last` (final stage,
  no connector to a next stage).
- **SchoolUpdateCard.astro** — text-first news item (title, optional date,
  description, link) with a small thumbnail.
- **Footer.astro** — wordmark, programme links (generated from
  `programmes.ts`), school section links, admissions link, copyright. No social,
  contact, privacy or terms links are shown until verified destinations exist.

## Content management

Content is separated from presentation and lives in `src/data/`.

- **Modify programme descriptions:** edit `src/data/programmes.ts`
  (`programmes` array). Each entry has `slug`, `name`, `stage`, `description`,
  optional `link`.
- **Add a school update:** add an entry to the `updates` array in
  `src/data/updates.ts` (`id`, `title`, optional `date`, `description`,
  optional `image`, optional `link`). The updates section and navigation link
  render only when entries exist.
- **Add educational approach content:** add entries to the `approach` array in
  `src/data/approach.ts` (`id`, `heading`, `body`). The approach section and
  navigation link render only when entries exist.
- **Update website metadata:** edit the `title`/`description` passed to
  `BaseLayout` in `src/pages/index.astro`, and the `site` object in
  `src/data/site.ts`.
- **Replace approved images:** add image files to `public/images/` and reference
  them from the data files. Do not fetch images from external websites.
- **Update admissions information:** edit `src/data/programmes.ts` (programme
  links/descriptions), the admissions steps/copy in
  `src/pages/index.astro`, and the external form URL via environment config.

## Environment configuration

Copy `.env.example` to `.env` and fill in values **only when approved by the
school**:

```
PUBLIC_SITE_URL=                      # live public URL (canonical + Open Graph)
PUBLIC_ADMISSIONS_FORM_URL=           # approved external admissions form URL
```

- `PUBLIC_ADMISSIONS_FORM_URL` is validated: only `https:` or an explicitly
  approved `http:` URL is accepted. When unset, the site shows an internal
  "Contact admissions" action and notes that the external form integration is
  pending approval. It is **not** represented as a connected admissions system.
- Do not store secrets in `.env`. `.env` is gitignored and must not be committed.

## Outstanding approvals

The following information is **not confirmed** and must not be fabricated. It is
represented with placeholders or the relevant sections are hidden entirely:

- School address, phone number, email
- Founding year / school history
- Programme age ranges, durations, entry requirements, fees
- Admissions deadlines and application instructions
- Academic results, accreditation status, awards
- Staff/faculty profiles, facilities, testimonials
- School-specific educational philosophy, values and learning outcomes
- Actual admissions application URL (`PUBLIC_ADMISSIONS_FORM_URL`)
- Approved school imagery and Open Graph image. The originally supplied
  `prog-primary.jpg`, `prog-igcse.jpg`, `approach-library.jpg`,
  `campus-building.jpg` and `news-*.jpg` were low-resolution upscales. They have
  been replaced with crops of the three sharp photographs (`hero-student.jpg`,
  `prog-early-years.jpg`, `prog-alevel.jpg`), so those subjects repeat across the
  page. `campus-building.jpg` now shows the library interior, not a campus
  building; the filename is kept so content references don't change. Replace
  these with approved, full-resolution school photography when available
- Social media accounts, privacy policy and terms pages

Where information is unavailable, the site uses controlled placeholders such as
"Programme details to be confirmed by the school" and the educational approach
and school news sections remain hidden until approved material is supplied.

## Testing

### Commands executed

| Command | Purpose | Result |
|---------|---------|--------|
| `npm install` | Install dependencies | Completed |
| `npx astro check` | TypeScript type-check | 0 errors, 0 warnings |
| `npm run build` (`astro build`) | Static production build | Build succeeded, 1 page |

### Browser verification

Verified with Google Chrome headless at viewport widths
320 / 375 / 430 / 768 / 1024 / 1440 / 1920:

- No horizontal scroll at any viewport (`scrollWidth === viewportWidth`)
- Zero console/page errors at any viewport
- Responsive navigation (mobile toggle, close-after-select, Escape close)
- Homepage sections render in correct order; unapproved sections (approach,
  updates) hidden until content exists
- No in-page link points to a missing anchor

### Screenshots

Saved in `docs/evidence/`:

- `desktop-home.png` — 1440 × 900
- `desktop-full.png` — 1440, full page
- `mobile-home.png` — 375 × 812

### Accessibility

- Semantic HTML (`nav`, `main`, `section`, `footer`, `h1`–`h3`, `time`, `ol`)
- Skip-to-content link
- One primary page heading; logical heading hierarchy
- ARIA attributes on navigation (`aria-label`, `role="menu"`, `aria-expanded`,
  `aria-controls`, `role="menuitem"`)
- Visible `:focus-visible` focus indicators
- Keyboard-navigable mobile menu
- Decorative images use empty `alt`; meaningful images use descriptive alt
- Colour contrast checked against WCAG 2.2 AA; gold is not used for small text
  on white/cream backgrounds (fails AA)
- Reduced-motion supported

### SEO

- Page title, meta description, `lang="en-GB"`
- Open Graph title/description/type/locale
- Canonical URL only when `PUBLIC_SITE_URL` is confirmed
- Favicon, semantic document structure, descriptive internal links

### Performance

- Static HTML output, minimal JavaScript (navigation toggle only)
- No render-blocking framework; fonts loaded via Google Fonts `display=swap`
- Efficient CSS; no unnecessary dependencies or animations

## Content integrity

No academic results, facilities, fees, dates, age groups, accreditations,
testimonials or school achievements are invented. All unconfirmed information is
either marked as pending confirmation or omitted entirely.

## Acceptance criteria status

The build passes, type-checks cleanly, has no horizontal overflow or console
errors across the required viewports, uses the supplied Everest Academy palette,
uses Playfair Display and Inter, presents all four programmes, provides a
prominent admissions next step, is responsive, separates content from
presentation, uses semantic/accessible HTML, includes basic SEO, optimises
imagery, and contains no fabricated school information or unrequested backend.

> **This website is not production-ready and is not connected to a live
> admissions system.** Missing approvals are listed under "Outstanding
> approvals" above and must be confirmed by the school or supervisor before any
> public deployment.
