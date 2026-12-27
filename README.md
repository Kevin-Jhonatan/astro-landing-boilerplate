# Astro Landing Template

Modern, reusable landing-page boilerplate for showcasing and promoting subscription products, built with Astro, Alpine.js and Tailwind CSS.


## Tech Stack

* Astro
* Alpine.js
* Tailwind CSS
* Bun

## Languages (i18n)

The site ships in English and Spanish. English is the default and keeps the root URLs (for example, `/`, `/proyectos/`, and `/blog/`). Spanish pages live under `/es/` (for example, `/es/`, `/es/proyectos/`, and `/es/blog/`). The language control in the header switches to the matching page when one exists.

Astro's built-in i18n routing is configured in `astro.config.mjs`. Shared UI copy is translated with `t(locale, 'Spanish source text')` from `src/i18n/index.ts`; `getLocale(pathname)` detects the current language and `localizePath(pathname, locale)` builds localized internal URLs. Keep Spanish as the source text for shared UI strings, adding the English translation to the `en` dictionary.

To add a page, create its default English route under `src/pages/` and its Spanish counterpart under `src/pages/es/`. For blog posts, add Markdown files with `locale: en` or `locale: es` in the frontmatter and give each translated entry its own localized `slug`. When adding a translated article pair, add their slug mapping to `articleSlugs` in `src/i18n/index.ts` so the language switch stays on the corresponding article.


## Project Structure

```text
src/
├── content.config.ts
├── components/
│   ├── blog/
│   │   ├── BlogArticle.astro
│   │   ├── BlogCard.astro
│   │   ├── BlogListing.astro
│   │   └── PostReaction.astro
│   ├── benefits/
│   │   ├── BenefitCard.astro
│   │   └── BenefitsSection.astro
│   ├── button/
│   │   ├── ActionLink.astro
│   │   ├── Button.astro
│   │   ├── HeaderLoginLink.astro
│   │   └── floating-whatsapp/
│   │       ├── FloatingWhatsApp.astro
│   │       └── FloatingWhatsApp.css
│   ├── footer/
│   │   └── Footer.astro
│   ├── form/
│   │   └── Input.astro
│   ├── hero/
│   │   ├── Hero.astro
│   │   └── HeroVideo.astro
│   ├── navigation/
│   │   ├── DarkModeToggle.astro
│   │   ├── Header.astro
│   │   └── HeaderNavItem.astro
│   ├── sections/
│   │   ├── CallToActionSection.astro
│   │   ├── FAQSection.astro
│   │   ├── HowItWorks.astro
│   │   ├── PoliciesContact.astro
│   │   ├── ProductDemo.astro
│   │   ├── ProductFeatures.astro
│   │   ├── ProductUpdates.astro
│   │   ├── ResultsSection.astro
│   │   ├── Testimonials.astro
│   │   └── UseCases.astro
│   ├── experience/
│   │   └── ExperienceSection.astro
│   ├── projects/
│   │   ├── FeaturedProjectCard.astro
│   │   ├── ProjectCard.astro
│   │   ├── ProjectDetail.astro
│   │   ├── ProjectSummaryCard.astro
│   │   └── ProjectsSection.astro
│   ├── shared/
│   │   └── Welcome.astro
│   ├── social/
│   │   ├── SocialIcon.astro
│   │   └── SocialLinks.astro
│   ├── status/
│   │   ├── StatusIllustration.astro
│   │   └── StatusPage.astro
│   └── subscription/
│       ├── PlanComparison.astro
│       ├── SubscriptionCard.astro
│       ├── SubscriptionPlans.astro
│       └── SubscriptionTrust.astro
├── layouts/
│   ├── Layout.astro
│   ├── LandingLayout.astro
│   └── BlogLayout.astro
├── pages/
│   ├── 404.astro
│   ├── acceso-denegado.astro
│   ├── experiencia.astro
│   ├── index.astro
│   ├── proyectos.astro
│   ├── proyectos/
│   │   └── [slug].astro
│   └── blog/
│       ├── index.astro
│       └── [slug].astro
├── content/
│   └── blog/
│       └── *.md
├── data/
│   ├── experience.ts
│   ├── projects.ts
│   ├── subscription-plans.ts
│   ├── product-updates.ts
│   └── site-contact.ts
├── schemas/
│   └── common.ts
├── styles/
└── assets/
```

`Layout.astro` provides the document shell, metadata, global styles and theme.
`LandingLayout.astro` composes that shell with the reusable header and main
content slot and footer. The blog layout reuses the same shell and provides
navigation that works across the home and blog pages.

The home page demonstrates a subscription-product landing: hero, product
features and preview, steps, benefits, use cases, sample testimonials and
results, free and paid plan cards, comparison, FAQs, policy details, support
contact and final CTA. Testimonials, policy copy and contact details are
example data and must be replaced with approved, accurate information before
publishing. Plan names,
prices and included features are sample data in `src/data/subscription-plans.ts`;
update that file to customize the cards and comparison table together. Social
profiles and the example support email live in `src/data/site-contact.ts`.
Replace those demo links before publishing. Header navigation and links are
configurable through component props. The landing defaults to the `My App`
brand and the `Tu empresa` copyright; both can be changed through `LandingLayout`
props.
`components/sections/ProductDemo.astro` provides an interactive sample interface and accepts
`videoSrc` and `videoPoster` props to use a real video when one is available.
`components/hero/Hero.astro` remains available as a static alternative; the
home page currently uses `components/hero/HeroVideo.astro` with a sample video
in `public/videos/`. Replace
`videoSrc` and `videoPoster` in `src/pages/index.astro` with your own files when
customizing the landing. The video is muted and loops, offers a play/pause
control and a mute toggle, and respects reduced-motion preferences. Pass
`muted={false}` to start unmuted; autoplay is attempted only when muted because
browsers require user interaction for video with sound. Without a clip, the
hero shows a static visual fallback.
Use `imageSrc` on `HeroVideo.astro` for a full-screen photo background instead;
`imageAlt` is optional and defaults to decorative. Components are grouped by
feature, and the WhatsApp component keeps its scroll-reveal CSS beside it so
that styling is only bundled where the component is used.

The sample video is *James Webb Space Telescope Launch and Orbit at L2*,
produced by NASA's Scientific Visualization Studio and in the public domain in
the United States. Source: [NASA SVS](https://svs.gsfc.nasa.gov/4991/) ·
[Wikimedia Commons file details](https://commons.wikimedia.org/wiki/File:James_Webb_Space_Telescope_Launch_and_Orbit_at_L2_(SVS4991_-_jwst_launch_1080p60).webm).

The results section uses fictional sample figures; replace them with verified
metrics and customer references before publishing. The homepage roadmap is
configured in `src/data/product-updates.ts` with `available`, `in-progress` and
`planned` statuses. Keep those items accurate and link published updates to
their blog posts.

## Blog

The `/blog/` page lists product news and updates written as Markdown files in
`src/content/blog/`. Copy `ejemplo-de-actualizacion.md`, update its frontmatter
and content, and save it with a unique filename. Entries marked `draft: true`
are excluded from the public listing and detail routes.

Each post requires `title`, `description`, `publishedAt` (`YYYY-MM-DD`) and
`category`. `author`, `tags` and `draft` are optional. The included posts are
demonstration content and should be replaced before publishing.

## SEO and social sharing

Set the public site URL in `astro.config.mjs`. It is used to generate canonical
URLs, absolute Open Graph/Twitter image URLs, and the sitemap. `public/robots.txt`
points crawlers to the generated sitemap index. The 404 and access-denied pages
are marked `noindex` and excluded from the sitemap.

`Layout.astro` provides page titles and descriptions, canonical links, Open
Graph and Twitter card metadata, and optional article metadata. Set
`socialImage` and `socialImageAlt` on `LandingLayout` to customize previews;
the homepage currently uses `public/videos/hero-demo-poster.jpg` as a temporary
example. Replace it with a branded image (ideally 1200 × 630) before publishing.
The homepage also preloads its hero poster to prioritize the likely LCP image.

`SubscriptionCard.astro` accepts an optional `discount` percentage from 0 to
100. Its price props are the base prices; when a positive discount is set, the
card calculates and displays the discounted prices for both billing cycles.

Reusable field validators live in `src/schemas/common.ts` and use Astro's
`astro/zod` export. Define specific schemas next to the feature or form that
uses them, and infer their TypeScript types from the schema.

## Portfolio sections

The homepage includes selected projects and a compact experience timeline. The
full project index is available at `/proyectos/`, with detail pages generated
from `src/data/projects.ts`. Cards link to a project detail page when it has
multiple media items; single-media projects link directly to their destination.
The full experience timeline is available at `/experiencia/` and is configured
in `src/data/experience.ts`. Replace the clearly marked example work history
with verified details before publishing.

Project cards use a small hover lift with a stable hover target to avoid visual
jitter. The FAQ uses a fixed desktop questions column so opening an answer does
not resize the column. Both sections adapt to narrow screens.
## Features

* Astro
* Alpine.js
* Tailwind CSS
* Responsive design
* SEO-friendly structure
* Reusable components
* Production-ready setup
* Bun support

## Theme Support

The template includes built-in Light and Dark themes with automatic persistence of the user's preference.

## Getting Started

### Install dependencies

```bash
bun install
```

### Start development server

```bash
bun run dev
```

Open:

```text
http://localhost:4321
```

## Build for Production

```bash
bun run build
```

Preview the production build:

```bash
bun run preview
```
