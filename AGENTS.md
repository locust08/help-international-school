# AGENTS.md — Enlightr (`@lexington/enlightr`)

**Enlightr** is a multipage Astro theme for an **online learning / course platform** (landing, course catalog, per-lesson video pages, teachers, team, student stories, and a blog), with supporting **marketing pages** (pricing, about), **forms** (sign-in, sign-up, contact), a **design system** under `/system/*`, and **legal-style** markdown pages (privacy, terms) from content collections.

## Tech stack

| Area | Details |
|------|---------|
| Framework | **Astro ^6.0.0** (`type: "module"`) |
| CSS | **Tailwind CSS ^4.1.13** via **`@tailwindcss/vite`** in `astro.config.mjs` |
| Content | **`@astrojs/mdx` ^5**; Markdown with **Shiki** theme `poimandres`; `markdown.drafts: true` |
| SEO / feed / sitemap | **`@lexingtonthemes/seo` ^0.1.0**; **`@astrojs/sitemap` ^3**; **`@astrojs/rss` ^4** |
| Tailwind plugins (in CSS) | **`@tailwindcss/forms`**, **`@tailwindcss/typography`**, **`tailwind-scrollbar-hide`** |
| Aliases | `@/*` → `src/*` (`tsconfig.json`) |

**Integrations** (from `astro.config.mjs`): `@astrojs/sitemap`, `@astrojs/mdx`. **Site URL:** `site: 'https://yourdomain.com'` — replace for production.

## Folder map

| Path | Role |
|------|------|
| `src/pages/` | File-based routes (see Routing below). |
| `src/layouts/` | `BaseLayout.astro`, feature layouts (`BlogLayout`, `CourseLayout`, `LessonLayout`, `TeamLayout`, `TeachersLayout`, `CustomersLayout`, `InfoPagesLayout`). |
| `src/components/` | UI by feature (`blog/`, `courses/`, `landing/`, `global/`, etc.) plus **`src/components/fundations/`** (head, elements, containers, icons, scripts). |
| `src/content/` | Markdown for collections (`posts`, `courses`, `lessons`, …) — see Content collections. |
| `src/styles/` | `global.css` — Tailwind entry, `@theme` tokens (fonts, colors). |
| `src/images/` | Images referenced from frontmatter (e.g. `/src/images/blog/...`) for `image()` metadata. |
| `public/` | Static assets served as-is (e.g. `public/videos/*.mp4` referenced in course/lesson frontmatter). |

There is **no** top-level `changelog` route; theme changelog is linked from the README on Lexington’s site.

## Content collections (`src/content.config.ts`)

Loader pattern for all collections: `glob` from a folder under `src/content/`. Schemas use **`z` from `astro/zod`**. Collections using **`image()`** expect image paths processed by Astro (see existing entries under `src/images/`).

### `infopages`

- **Folder:** `src/content/infopages/`
- **Required fields:** `page` (string), `pubDate` (coerced date)
- **Images:** none in schema
- **Template:** copy structure from `src/content/infopages/privacy.md` or `src/content/infopages/terms.md`

### `customers`

- **Folder:** `src/content/customers/`
- **Required fields:** `name`, `avatar` (`url` + `alt` via `image()`), `course`, `quote`, `testimonial`
- **Optional:** `location`, `occupation`
- **Template:** `src/content/customers/1.md`

### `team`

- **Folder:** `src/content/team/`
- **Required fields:** `name`, `image` (`url` + `alt` via `image()`)
- **Optional:** `role`, `bio`, `socials` (`twitter`, `website`, `linkedin`, `email`)
- **Template:** `src/content/team/david-lee.md`

### `posts` (collection key: `posts`)

- **Folder:** `src/content/posts/`
- **Required fields:** `title`, `pubDate`, `description`, `team` (string id — matches a `team` entry id, e.g. `david-lee`), `image` (`url` + `alt` via `image()`), `tags` (string array)
- **Template:** `src/content/posts/1.md`

### `courses`

- **Folder:** `src/content/courses/`
- **Required fields:** `title`, `description`, `pubDate`, `teacher`, `duration`, `videoUrl`, `price` (number ≥ 0), `skills` (string array), `sections` (array of `{ title, lessons }` where each `lessons` item is a **lesson id** string like `astro-fundamentals/what-is-astro`), `image` (`url` + `alt` via `image()`)
- **Optional:** `tags`, `isFeatured`, `isFree`, `isNew`, `isLocked`
- **Template:** `src/content/courses/astro-fundamentals.md`

### `lessons`

- **Folder:** `src/content/lessons/` (nested: `src/content/lessons/<course-folder>/<slug>.md`)
- **Required fields:** `title`, `duration`, `videoUrl`, `course` (string — **must** match the parent **`courses` entry `id`** / filename stem, e.g. `astro-fundamentals`), `section` (string)
- **Optional:** `isLocked`
- **Template:** `src/content/lessons/astro-fundamentals/what-is-astro.md`

### `teachers`

- **Folder:** `src/content/teachers/`
- **Required fields:** `name`, `role`, `bio`, `image` (`url` + `alt` via `image()`)
- **Optional:** `org`, `socials` (`twitter`, `linkedin`, `website`)
- **Template:** `src/content/teachers/matteo-romano.md`

**Exported `collections` keys:** `team`, `courses`, `lessons`, `teachers`, `customers`, `infopages`, `posts`.

## Routing conventions

| URL pattern | Source |
|-------------|--------|
| `/` | `src/pages/index.astro` |
| `/about`, `/pricing` | Matching `.astro` files |
| `/blog`, `/blog/posts/[...slug]` | `posts` collection; slug = entry `id` (e.g. `1` from `1.md`) |
| `/blog/tags`, `/blog/tags/[tag]` | Tag index and filtered posts |
| `/courses`, `/courses/tags/...` | Course listing and tags |
| `/courses/[course]` | Course detail; `[course]` = course entry `id` |
| `/courses/[course]/[lesson]` | Lesson page; built from `lessons` entry `id` split as `course/lessonSlug` |
| `/team`, `/team/[...slug]` | `team` collection |
| `/teachers`, `/teachers/[...slug]` | `teachers` collection |
| `/customers`, `/customers/[...slug]` | `customers` collection |
| `/infopages/[...slug]` | `infopages`; slug = file basename (`privacy`, `terms`) |
| `/forms/sign-in`, `sign-up`, `contact` | `src/pages/forms/*.astro` |
| `/system/overview`, `colors`, `typography`, `buttons`, `links` | Design system pages |
| `/rss.xml` | `src/pages/rss.xml.js` |
| `404` | `src/pages/404.astro` |

Dynamic segments in use: **`[...slug]`** (blog posts, infopages, team, teachers, customers), **`[course]`** / **`[lesson]`**, **`[tag]`** (blog and course tags).

**RSS:** `src/pages/rss.xml.js` uses `pagesGlobToRssItems(import.meta.glob('./blog/*.{md,mdx}'))` relative to `src/pages/`. There are **no** `*.md`/`*.mdx` files under `src/pages/blog/` (blog copy lives in `src/content/posts/`). Align the glob or folder with real content if the feed should list posts.

## Customization guide

- **Site URL / canonical:** `astro.config.mjs` → `site`. **`Seo.astro`** (`src/components/fundations/head/Seo.astro`) still contains placeholder titles/URLs — update for real metadata / Open Graph / Twitter cards.
- **Brand colors & typography:** `src/styles/global.css` — `@theme` (`--font-sans`, `--font-display`, `--color-accent-*`, `--color-violet-*`, etc.) and `@plugin` lines for Tailwind add-ons.
- **Global chrome:** `src/layouts/BaseLayout.astro` imports **`Navigation`**, **`Footer`**, **`BaseHead`**, global CSS, and floating **`CoursesSearch`**. Optional props: `hideNav`, `hideFooter`.
- **Head stack:** `src/components/fundations/head/BaseHead.astro` composes `Seo`, `Meta`, `Fonts`, `Favicons`, and scripts (`Fuse`, `KeenSlider`).
- **Nav / footer links:** `src/components/global/Navigation.astro` and `src/components/global/Footer.astro` use local arrays (`navigationLinks`, `footerLinks`) — edit there for IA.

## Commands

From **README.md** (run from repo root):

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server |
| `npm run build` | Production build → `./dist/` |
| `npm run preview` | Preview production build |
| `npm run astro ...` | Astro CLI |
| `npm run astro --help` | Astro CLI help |

**Requirements:** Node.js **18 or 20** (LTS), npm.

## Guardrails

- Do **not** rename `src/components/fundations/` — the spelling **`fundations`** is intentional and used in imports across the project.
- Avoid widening **`src/content.config.ts`** Zod schemas without updating every layout/page that reads `entry.data` fields.
- Prefer **minimal diffs** consistent with existing patterns (`@/` imports, collection names, layout props).
- **`astro.config.mjs`** and **`src/content.config.ts`** should only change together when routing or collection shape actually requires it.

## Lexington Themes — docs & support

Use the same pattern as **README.md**:

- **Documentation:** https://lexingtonthemes.com/documentation  
- **Support:** https://lexingtonthemes.com/legal/support/  
- **Theme specs (Enlightr):** https://lexingtonthemes.com/templates/enlightr  
- **Changelog (Enlightr):** https://lexingtonthemes.com/changelog/enlightr  
- **Publisher:** https://lexingtonthemes.com/
