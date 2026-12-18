# Danyal Lotfi · دانیال لطفی: Developer Portfolio (v2)

Official bilingual (English / Persian) portfolio of Danyal Lotfi, a frontend-focused full-stack developer.
Built with **Next.js 16 (App Router)**, **React 19**, **strict TypeScript**, **Tailwind CSS 4** and **Framer Motion**.

- `/en` (LTR) and `/fa` (RTL) are separate, statically generated, indexable pages.
- Server Components by default; client JavaScript is limited to navigation, the theme toggle, scroll reveals and a copy-email button.
- Light and dark themes are designed independently around the brand accent **#2DD4BF**.
- Every image is a configurable slot with a designed placeholder, so the site works before real photos exist.

## Requirements

- Node.js **20.9 or newer** (developed on Node 22)
- npm 10+

## Installation

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
```

## Development

```bash
npm run dev          # http://localhost:3000  (redirects to /en)
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
```

## Production build

```bash
npm run build
npm start            # serves the production build on :3000
npm run verify:seo   # dependency-free SEO smoke test against http://localhost:3000
npm run check        # typecheck + lint + build
```

`npm run verify:seo -- https://your-domain.com` runs the same checks against a deployed site.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin without a trailing slash. Drives canonical URLs, hreflang, sitemap, robots, Open Graph and JSON-LD. Defaults to `https://danyal-lotfi-dev-portfolio.vercel.app`. **Set it in Vercel when the final domain is known.** |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag token (the `content` value only). Empty means no tag is rendered. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional Bing Webmaster Tools token. |
| `NEXT_PUBLIC_IMAGE_HOSTS` | Comma-separated extra hostnames allowed for remote `next/image` sources. |

No secrets are required, and none are stored in the repository.

## Architecture

```text
src/
├── app/
│   ├── [locale]/            layout (html lang/dir, fonts, theme script), page, localized 404,
│   │                        opengraph-image, twitter-image, catch-all that returns a real 404
│   ├── global-not-found.tsx 404 for URLs outside /en and /fa
│   ├── sitemap.ts  robots.ts  icon.svg  apple-icon.tsx
├── features/                one folder per section: navigation, hero, about, skills,
│                            projects, experience, contact, footer
├── components/
│   ├── ui/                  small presentational pieces (social list)
│   └── shared/              reveal (Framer Motion), media-frame, placeholder-art, icons, json-ld
├── config/                  site.ts (identity, socials, SEO), assets.ts (all images), sections.ts
├── data/                    projects.ts, skills.ts, experience.ts (localized content)
├── i18n/                    config, typed dictionaries (en.ts, fa.ts), get-dictionary
├── lib/                     seo.ts, structured-data.ts, og.tsx, fonts.ts, theme.ts, format.ts
├── hooks/                   use-active-section.ts
├── styles/globals.css       design tokens (CSS variables) and component styles
└── fonts/                   self-hosted Bricolage Grotesque and Vazirmatn (SIL OFL)
```

Design notes:

- **Hero**: bilingual name lockup (Latin and Persian on one baseline, joined by a teal leader line) next to a leaf-shaped portrait frame with an offset keyline. Fits inside a 1366 × 768 viewport.
- **Sections**: each desktop section has `min-height: 100svh` and may grow; nothing is clipped or scrolls internally. Mobile uses natural flow.
- **Motion**: below-the-fold reveals use Framer Motion `whileInView` with `once: true`, 14px of travel, `transform` and `opacity` only, loaded through `LazyMotion` so animation code is fetched after hydration. `prefers-reduced-motion` is respected (Framer `MotionConfig` plus CSS). The Hero uses CSS-only entrance animation so it never waits for JavaScript.
- **Typography**: logical CSS properties and `dir` on `<html>` make RTL a true mirror, not a patch. Persian text gets no negative letter-spacing (it would break joined letters) and uses Persian digits.

## Theme configuration

- Tokens live in `src/styles/globals.css` (`:root` for light, `:root[data-theme="dark"]` for dark). Edit colors there; Tailwind utilities (`bg-bg`, `text-ink`, `text-accent-ink`, …) read the same variables.
- `#2DD4BF` is `--accent`. Because it is too light for body-size text on a light background, `--accent-ink` is the readable teal for text and links (`#0B6B61` light, `#2DD4BF` dark). Buttons use `--accent` with `--on-accent` text.
- An inline script in `<head>` sets `data-theme` before first paint (no flash), using the saved choice or the system preference on the first visit. The toggle is stateless: it flips the attribute inside a View Transition, a single compositor cross-fade, so there are no page-wide CSS transitions and no React re-renders. Browsers without View Transitions switch instantly.

## Language configuration

- Locales are declared in `src/i18n/config.ts` (`locales`, `localeMeta`).
- UI strings: `src/i18n/dictionaries/en.ts` and `fa.ts` (both typed against `Dictionary`, so a missing key fails type-checking).
- Content (projects, skills, timeline) is localized inline in `src/data/*.ts` using `{ en, fa }` objects.
- `/` redirects (HTTP 308) to `/en`. There is **no** language sniffing, so crawlers and visitors can always reach both versions.
- To add a language: add it to `locales`/`localeMeta`, create a dictionary, add `{ xx: … }` entries in `src/data`, and add a font if the script needs one.

## Updating personal information

Edit `src/config/site.ts`: name, Persian name, job title, email, GitHub username, social links, `knowsAbout` topics, and the optional `availability` badge (set `availability: { en: "…", fa: "…" }` to show it; `null` hides it). Bump `contentUpdated` when content changes (used for the sitemap `lastmod`).
Longer copy lives in the dictionaries; education details are in `src/data/experience.ts`.

## Replacing images

All images are declared in **`src/config/assets.ts`**:

```ts
heroPortrait: { src: null, width: 960, height: 1200, alt: { en: "…", fa: "…" } },
```

1. Put a file in `public/images/` and use `src: "/images/portrait.jpg"`, **or** use a remote URL such as `src: "https://cdn.example.com/portrait.jpg"` and add `cdn.example.com` to `NEXT_PUBLIC_IMAGE_HOSTS`.
2. Keep `width` and `height` at the real aspect ratio (portrait 4:5, projects 16:10). They reserve layout space, so nothing shifts.
3. Update the `alt` text in both languages.

`null` renders a theme-aware placeholder with the same dimensions. The Hero portrait is rendered with `priority` (it is the likely LCP element); project images are lazy-loaded. Optionally set `ogImage.src` to a 1200 × 630 file; otherwise the generated `/en/opengraph-image` and `/fa/opengraph-image` are used.

## Adding a project

1. Add an entry to `src/data/projects.ts` (`id`, `layout`, `year`, `tech`, `links`, localized `name`/`category`/`summary`).
2. Add the new id to `ProjectId` in `src/types/index.ts`.
3. Add an image slot under `projects` in `src/config/assets.ts`.

Layouts: `feature` (full-width image, three text columns), `split` (image beside text), `compact` (two-up pair). The Projects section renders one `feature`, one `split` and any number of `compact` items.

## SEO configuration

Built into the architecture rather than bolted on:

- Static HTML for both languages; all content, headings, links and JSON-LD are in the initial response.
- `generateMetadata` per locale: title, description, keywords, canonical (`/en`, `/fa`), `hreflang` (`en`, `fa`, `x-default` → `/en`), Open Graph (`og:locale`, alternates), Twitter card, robots with large-preview directives.
- JSON-LD `@graph` with **Person** (name, Persian `alternateName`, `jobTitle`, `knowsAbout`, `sameAs`), **WebSite** and **ProfilePage**, linked by `@id`. `image` is omitted until a real portrait is configured. `BreadcrumbList` is intentionally absent because each language is a single page.
- `sitemap.xml` (both URLs with hreflang alternates), `robots.txt`, favicon (`icon.svg`, `apple-icon`), generated 1200 × 630 social images in both languages.
- Real 404 status codes: `/does-not-exist`, `/en/anything` and `/fa/anything` all return 404 with a localized page.
- `sameAs` contains only the four verified profiles (GitHub, LinkedIn, Instagram, Telegram).

No tool can guarantee rankings. The foundation targets the queries in the brief ("Danyal Lotfi", "Danyal Lotfi Next.js Developer", "دانیال لطفی", "پورتفولیو دانیال لطفی", …) through consistent naming in titles, the `<h1>`, metadata, structured data, About copy, footer and `sameAs`, without keyword stuffing.

### Search Console setup (external steps)

1. Deploy to Vercel and set `NEXT_PUBLIC_SITE_URL` to the final production origin; redeploy.
2. In [Google Search Console](https://search.google.com/search-console) add a **URL-prefix** property for that origin (or a Domain property if you own the domain).
3. Choose *HTML tag* verification, copy only the `content` value into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, then click **Verify**.
4. Submit `https://<your-origin>/sitemap.xml` under *Sitemaps*.
5. Use *URL inspection* on `/en` and `/fa` and request indexing.
6. Make sure your GitHub, LinkedIn, Instagram and Telegram profiles name you "Danyal Lotfi" and link back to this site; that is the strongest off-site signal for the personal-name entity.

`*.vercel.app` URLs are indexable. If you later move to a custom domain, set the new `NEXT_PUBLIC_SITE_URL` and add a permanent redirect from the old origin.

## Deploying to Vercel

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js; defaults are correct).
2. Add the environment variables above.
3. Deploy. `vercel.json` is not needed.

## Verification performed

Measured on the production build (`next build && next start`) in a headless Chromium sandbox with software rendering. Treat these as indicative and re-run on your own hardware or PageSpeed Insights:

| Check | Result |
| --- | --- |
| `tsc --noEmit`, `eslint .`, `next build` | pass, no warnings |
| Lighthouse desktop `/en` and `/fa` | Performance 100, Accessibility 100, Best Practices 100, SEO 100 (LCP 0.3 s / 0.6 s, CLS 0, TBT 0–20 ms) |
| Lighthouse mobile `/en` (4× CPU throttle) | Performance 97–98, other categories 100 (LCP 1.1 s, CLS 0, TBT 150–190 ms) |
| Lighthouse mobile `/fa` (4× CPU throttle) | Performance 89–98 across six runs (the sandbox is noisy), other categories 100 (LCP 1.1 s; TBT 160–430 ms; CLS 0 in five of six runs, 0.105 once when the Persian font swapped in) |
| axe-core (WCAG 2.2 AA + best practices) | 0 violations: en/fa × light/dark × 1366 px/390 px |
| Hero fits first viewport | verified at 1024×768, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080 (both languages) |
| No horizontal overflow | verified from 320 px to 1920 px (both languages) |
| Theme toggle | system preference on first visit, persistence across reload, attribute flips about 50 ms after click in the sandbox with no long tasks |
| `npm run verify:seo` | all checks pass |

## Known limits and things to confirm

- **Portrait and project screenshots are placeholders** until you fill `src/config/assets.ts`.
- **Project link mapping**: live/source URLs come from your GitHub repositories' homepage fields. *Persian Portfolio → `portfolio`* and *English Portfolio → `new-portfolio-app`* are best matches; please confirm.
- **Persian copy** was written to read naturally, but have a native reader review the tone before launch.
- The previous site's contact link used a different email address than the one displayed; this site uses `danyal.lotfi2183@gmail.com` everywhere.
- Statistics on the old site ("3+ years", "10+ projects", skill percentages) were deliberately **not** carried over because they cannot be verified.
- `npm install` may print a deprecation notice for ESLint 9. It is pinned on purpose: the plugins inside `eslint-config-next` do not yet declare ESLint 10 support, and a mismatched peer set is a worse trade than a notice.

## Licenses

Source code: all rights reserved by Danyal Lotfi unless you choose a license.
Fonts: Bricolage Grotesque and Vazirmatn, SIL Open Font License 1.1 (see `src/fonts/LICENSE-*.txt`).
Brand glyphs come from [Simple Icons](https://simpleicons.org) (CC0). The LinkedIn glyph is a compact hand-drawn "in" mark.
