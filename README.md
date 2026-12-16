# Winkuri — website

[Tiếng Việt](README.vi.md)

The website for **Winkuri**, a set of "living" SVG faces for people and animals. The eyes follow your cursor, blink, and change mood.

- Live site: https://winkuri.vercel.app (planned main domain: winkuri.com)
- Source: https://github.com/RinNguyens/winkuri
- Original design: the "Winkuri web design" canvas. This website rebuilds that canvas in code.

---

## Contents

1. [Tech stack](#tech-stack)
2. [Running locally](#running-locally)
3. [Scripts](#scripts)
4. [Pages](#pages)
5. [Project structure](#project-structure)
6. [Two languages (i18n)](#two-languages-i18n)
7. [Light / dark theme and colors](#light--dark-theme-and-colors)
8. [Fonts](#fonts)
9. [Faces (SVG images)](#faces-svg-images)
10. [Sound](#sound)
11. [GitHub links](#github-links)
12. [Premium page](#premium-page)
13. [Adding a page](#adding-a-page)
14. [Deploying](#deploying)
15. [Notes for contributors](#notes-for-contributors)

---

## Tech stack

| Part | What we use |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, `cacheComponents`, Turbopack) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) (`radix-nova` style, on Radix UI) |
| Icons | [lucide-react](https://lucide.dev) plus a few hand-drawn SVG icons in `src/components/site/icons.tsx` |
| Light / dark | [next-themes](https://github.com/pacocoursey/next-themes) |
| Language | TypeScript (strict) |
| Hosting | [Vercel](https://vercel.com), project `winkuri`, connected to GitHub |

The site needs no database, no API and no environment variables to run.

## Running locally

You need **Node.js 20.9 or later** (required by Next.js 16) and npm.

```bash
git clone https://github.com/RinNguyens/winkuri.git
cd winkuri
npm install
npm run dev -- --port 3100
```

Then open:

- http://localhost:3100 : English (default)
- http://localhost:3100/vi : Vietnamese

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload (port 3000 by default; add `-- --port 3100` to change it) |
| `npm run build` | Builds for production and type-checks. A type error fails the build, so run this before you push |
| `npm run start` | Serves the production build (run `npm run build` first) |

There is no automated test suite and ESLint is not set up yet. `npm run build` is the main check.

## Pages

English lives at the root path; Vietnamese lives under `/vi`.

| Page | English | Vietnamese | Code |
| --- | --- | --- | --- |
| Home | `/` | `/vi` | `src/components/pages/home` |
| Library | `/library` | `/vi/library` | `src/components/pages/library` |
| People | `/people` | `/vi/people` | `src/components/pages/people` |
| Anime | `/anime` | `/vi/anime` | `src/components/pages/anime` |
| Chibi | `/chibi` | `/vi/chibi` | `src/components/pages/chibi` |
| Styles | `/styles` | `/vi/styles` | `src/components/pages/styles` |
| Docs | `/docs` | `/vi/docs` | `src/components/pages/docs` |
| Premium (1-year and lifetime plans) | `/premium` | `/vi/premium` | `src/components/pages/premium` |
| Design system | `/system` | `/vi/system` | `src/components/pages/system` |
| 404 | any path without a page | | `src/app/[lang]/not-found.tsx` |

Notes:

- **Design system (`/system`)** is hidden from the menu and set to `noindex`, but still opens by URL. To show it in the menu again, add `["Hệ thiết kế", "system"]` to `NAV` in `src/components/site/header.tsx`.
- Old `/en/...` links redirect (307) to the root path, so links shared earlier still work.

## Project structure

```text
.
├── public/
│   └── faces/              # 475 SVG faces (anime, cast, chibi, people, styles)
├── src/
│   ├── proxy.ts            # Language routing: rewrites "/" to "/en", leaves "/vi" as is
│   ├── app/
│   │   ├── globals.css     # Light/dark palette, wires Tailwind to shadcn
│   │   ├── fonts/          # Self-hosted fonts (.woff2), split into Latin and Vietnamese-diacritics files
│   │   ├── icon.svg, apple-icon.png
│   │   └── [lang]/         # Every page, one folder each; [lang] is "en" or "vi"
│   │       ├── layout.tsx  # <html lang>, fonts, ThemeProvider, SoundFx, shared metadata
│   │       ├── page.tsx    # Home page
│   │       ├── library/ people/ anime/ chibi/ styles/ docs/ premium/ system/
│   │       ├── not-found.tsx, [...missing]/  # 404 page
│   │       └── by-lang.tsx # Picks the en/vi version in the browser (used by the 404)
│   ├── components/
│   │   ├── site/           # Shared frame: header, footer, theme toggle, sound, "npm i winkuri" pill, PointerEyes
│   │   ├── pages/<page>/   # Content for each page: index.tsx, data.ts, page CSS if needed
│   │   └── ui/             # shadcn/ui components
│   ├── i18n/
│   │   ├── index.ts        # LANGS, makeT/t(), href(), alternatesFor()
│   │   └── en.json         # Vietnamese → English dictionary
│   └── lib/
│       ├── faces.ts        # face("/_blob/<id>") → image path in public/faces
│       ├── blob-map.json   # Design-file image ids → SVG files
│       ├── links.ts        # Every GitHub link on the site
│       ├── sfx.ts          # Sound effects, synthesized with Web Audio
│       └── utils.ts        # cn() for merging Tailwind classes
├── components.json         # shadcn/ui config
├── next.config.ts
└── AGENTS.md               # Notes for AI assistants about Next.js 16 (added by `next dev`)
```

Each `src/app/[lang]/<page>/page.tsx` does only two things: sets metadata (title, canonical, hreflang) and wraps the content in `PageShell`. The real content lives in `src/components/pages/<page>/`.

## Two languages (i18n)

### Routing

- Every page lives under `src/app/[lang]`, where `lang` is `en` or `vi` (declared in `LANGS` in `src/i18n/index.ts`).
- `src/proxy.ts` (Next.js 16 calls middleware "proxy") handles paths:
  - `/vi/...` is left as is and serves Vietnamese.
  - `/en/...` redirects to the path without a prefix.
  - Every other path is rewritten to `/en/...` on the server, so English gets short URLs (`/library`).
- Always build internal links with `href(lang, route, hash?)`. It adds `/vi` when needed, e.g. `href("vi", "docs", "#faq")` gives `/vi/docs#faq`. Don't hand-write prefixed paths.
- `alternatesFor(lang, route)` builds the canonical URL and hreflang (`en`, `vi`, and `x-default` pointing at English) for each page.

### Writing text on a page

Text in the code is **written in Vietnamese** and wrapped in `t()`:

```tsx
import { makeT, type Lang } from "@/i18n";

export function Hello({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <>
      <h2>{t("Thư viện")}</h2>                                  {/* English comes from en.json */}
      <p>{t("Chưa thấy câu của bạn?", "Question not here?")}</p>  {/* English written inline */}
    </>
  );
}
```

- With `lang = "vi"`, `t()` returns the Vietnamese text unchanged.
- With `lang = "en"`, `t()` uses the second argument if there is one; otherwise it looks the text up in `src/i18n/en.json`.
- Text that is **neither in the dictionary nor given a second argument shows up in Vietnamese** on the English site. When you add text, either pass the English as the second argument or add the sentence to `en.json`.

`en.json` layout:

| Key | Contents |
| --- | --- |
| `D` | Main dictionary: full Vietnamese sentence → English sentence |
| `LOW` | Lowercase mood and state words (e.g. "vui", "buồn ngủ"), used to build phrases like "Name, mood" |
| `SPC` | Species names (mèo, chó…) |
| `TRAIT_L` | Personality traits |
| `EXL` | Labels for the 12 expressions in the Docs page playground |

`toEn()` in `src/i18n/index.ts` also translates a few composed patterns on its own, such as "Mèo Mochi, vui" or "mèo · tính tò mò · #3", so you don't need a dictionary entry for every combination.

## Light / dark theme and colors

- `next-themes` puts a `dark` class on `<html>` and follows the system setting by default. The toggle is in `src/components/site/theme.tsx`.
- The palette lives in `src/app/globals.css`:
  - `--w-*` variables in `:root` (light) and `.dark` (dark) are the Winkuri colors.
  - The `@theme inline` block maps those variables into Tailwind, so the code uses classes like `bg-surf`, `bg-bg2`, `bg-sunk`, `text-ink`, `text-ink2`, `bg-brand`, `text-brand-text`, `bg-btn`, `text-btn-ink`, `border-line`, `shadow-soft`…
  - shadcn's variables (`--background`, `--primary`…) are set here too, so the components in `src/components/ui` match.
- To change a color, edit its `--w-*` variable in **both** `:root` and `.dark`.

## Fonts

| Role | Font | Tailwind class |
| --- | --- | --- |
| Headings | Baloo 2 (700–800) | `font-display` |
| Body | Nunito (400–800) | `font-sans` (default) |
| Code | JetBrains Mono (400–500) | `font-mono` |

- Fonts are self-hosted from `src/app/fonts/` via `next/font/local`; nothing is fetched from Google Fonts at runtime. The files come from Google Fonts under the SIL OFL license.
- Each font is split into two files, Latin and Vietnamese diacritics, each with its own `unicode-range`. English pages load only the Latin file; Vietnamese pages also load the diacritics file (about 70 KB lighter per page than Google's three-file split).
- The config is at the top of `src/app/[lang]/layout.tsx`.

## Faces (SVG images)

- 475 SVG images in `public/faces/`, grouped by folder:

  | Folder | Images | Used on |
  | --- | --- | --- |
  | `anime/` | 48 | Anime page |
  | `cast/` | 107 | Home, Library, character cards |
  | `chibi/` | 67 | Chibi page |
  | `people/` | 94 | People page |
  | `styles/` | 159 | Styles page |

- These are exactly the images used on the design canvas. The code refers to them by their original design-file id:

  ```tsx
  import { face } from "@/lib/faces";
  <img src={face("/_blob/ef763a0f0d15390552f7d7655ee7059d")} alt="" />
  ```

  `face()` looks the id up in `src/lib/blob-map.json` to get the real path (e.g. `/faces/cast/c0.svg`). An id that isn't in the map throws at build time, so broken images can't ship.
- To add an image: copy the SVG into the right folder in `public/faces/` and add a line `"<id>": "/faces/<group>/<name>.svg"` to `blob-map.json`.
- **Eyes that follow the cursor:** wrap the image container in `PointerEyes` (`src/components/site/pointer-eyes.tsx`). It sets `--mx`/`--my` (−1…1) from the cursor position; pupils with the `.pk-pupil` class use those to move. If the cursor stays still for more than 2.4 seconds, the eyes start looking around on their own. With "reduce motion" turned on, the eyes still follow the cursor but don't glide or wander.
- The Library page can download many images at once as a ZIP, built in the browser by `src/components/pages/library/zip.ts` (no external library).

## Sound

The site has small sound effects for clicks and for things the faces do (bumping, popping, babbling). They are synthesized with Web Audio in `src/lib/sfx.ts`; no audio files are loaded.

- Sound only plays after the visitor has tapped, clicked or pressed a key (browsers require this), so a page always opens silent.
- The speaker button in the header (`SoundToggle`) mutes and unmutes. The choice is remembered in `localStorage` under `winkuri:sound`.
- Each sound has its own cooldown, and at most 14 sounds play at once, so a pile of faces colliding doesn't turn into noise. Nothing plays while the tab is hidden.
- `SoundFx` (`src/components/site/sound.tsx`) is mounted once in the layout and gives every control a default sound:
  - Switches play `on` / `off`, expandable controls play `open` / `close`, other buttons and links play `tap`.
  - `data-sfx="ding"` (or any other sound name) on a button or its parent plays that sound instead.
  - `data-sfx="none"` keeps it silent, for components that play their own sound.
- To play a sound from code: `play("pop", { vol: 0.8, pitch: 1.1 })` from `@/lib/sfx`. Sound names are listed in the `Sfx` type.

## GitHub links

Every GitHub link on the site comes from `src/lib/links.ts`:

| Constant | Points to | Used in |
| --- | --- | --- |
| `GITHUB` | the repo page | header GitHub button, footer, "Follow on GitHub" on Premium |
| `GITHUB_ISSUES` | `/issues` | "Report a bug" in the footer, "Discussion" in Docs |
| `GITHUB_NEW_ISSUE` | `/issues/new` | "Open an issue" in the Premium FAQ |
| `GITHUB_CHANGELOG` | `/commits/main` | "Changelog" in the footer and Docs |
| `githubSource(path)` | a file on the `main` branch | "Edit this page on GitHub" in Docs |

To switch repos, change `GITHUB` in that file. The repo must be public for visitors to open these links.

## Premium page

Prices, perks and policies on the Premium page are **placeholders, not final**. All the numbers live in `src/components/pages/premium/data.ts`:

| Constant | Meaning |
| --- | --- |
| `PRICES` | 1-year and lifetime prices in VND and USD. The Vietnamese site shows VND, the English site shows USD; visitors can switch with the currency picker |
| `CHECKOUT` | Checkout link for each plan. While it's `null`, the buy button shows "Coming soon" instead of a button that does nothing |
| `ON_SALE` | Computed: `true` once at least one plan has a checkout link |
| `POLICY_FINAL` | When `false`, the page says the refund and update policies are provisional. Set to `true` once they're final |
| `FOLLOW_URL` | Where to follow the launch date while checkout isn't open (currently the GitHub repo) |

The `npm i winkuri` command shown on the site is the planned package name; the package **is not published on npm yet**.

## Adding a page

Example: a "Blog" page at `/blog` and `/vi/blog`.

1. **Declare the route** in `src/i18n/index.ts`: add `"blog"` to the `Route` type and `blog: "/blog"` to `ROUTES`.
2. **Write the content** in `src/components/pages/blog/index.tsx`:

   ```tsx
   import { makeT, type Lang } from "@/i18n";

   export function BlogPage({ lang }: { lang: Lang }) {
     const t = makeT(lang);
     return <section className="mx-auto max-w-[1236px] px-7 py-16"><h1>{t("Nhật ký", "Blog")}</h1></section>;
   }
   ```

3. **Create the page** at `src/app/[lang]/blog/page.tsx`, following the other pages:

   ```tsx
   import type { Metadata } from "next";
   import { PageShell } from "@/components/site/page-shell";
   import { BlogPage } from "@/components/pages/blog";
   import { alternatesFor, type Lang } from "@/i18n";

   export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
     const { lang } = await params;
     return { title: lang === "en" ? "Blog" : "Nhật ký", alternates: alternatesFor(lang, "blog") };
   }

   export default async function Page({ params }: PageProps<"/[lang]/blog">) {
     const lang = (await params).lang as Lang;
     return (
       <PageShell lang={lang} active="blog">
         <BlogPage lang={lang} />
       </PageShell>
     );
   }
   ```

4. **Add it to the menu** (if needed): add `["Nhật ký", "blog"]` to `NAV` in `src/components/site/header.tsx`, and add the translation "Nhật ký" → "Blog" to `D` in `en.json`.
5. Run `npm run build` and check both `/blog` and `/vi/blog`.

## Deploying

The site deploys to Vercel, project `winkuri`, which is connected to this GitHub repo:

- **Push to `main`** → Vercel builds and ships to production (https://winkuri.vercel.app), usually in under a minute.
- Push to any other branch → Vercel creates a preview deployment with its own URL, without touching production.

Usual flow:

```bash
npm run build          # make sure it builds locally
git add -A
git commit -m "..."
git push origin main   # Vercel deploys on its own
```

Check deployment status with the Vercel CLI (run `vercel login` and `vercel link` once first):

```bash
vercel ls winkuri
```

Deploy straight from your machine, bypassing GitHub (rarely needed):

```bash
vercel --prod
```

No environment variables need to be set on Vercel. `.env*` files and the `.vercel` folder are already in `.gitignore`; don't commit them.

## Notes for contributors

- **This is Next.js 16**, which changes a lot from earlier versions: middleware is renamed to `proxy.ts`, `params` is a Promise (`await params`), `PageProps<"/[lang]/...">` and `LayoutProps` types are built in, and `cacheComponents` is on in `next.config.ts`. When you're unsure about an API, read the docs bundled in `node_modules/next/dist/docs/` rather than relying on memory of older Next.js.
- Add shadcn components with `npx shadcn@latest add <name>`; the files go into `src/components/ui`.
- Merge conditional Tailwind classes with `cn()` from `@/lib/utils`.
- Imports use the `@/` alias for `src/` (e.g. `@/components/site/header`).
- Code comments are written in Vietnamese; keep that for consistency.
- The site cares about accessibility: a "Skip to content" link, `aria-current` on the menu, `alt=""` on decorative images, and respect for `prefers-reduced-motion`. Keep these when you add new parts.
- The footer says "open source, MIT license", but the repo **has no `LICENSE` file yet**. If the repo goes public, add one to match.
- The living-face library (the code for the `winkuri` package) and the old Vite demo live in the parent project outside this repo, not here.
