# Loc Hoang portfolio

A single-page portfolio for hiring teams. It presents Loc Hoang’s JavaScript engineering work through an overview, technical expertise, a feature delivery workflow, and professional experience by domain.

## Local development

Install dependencies and start the development server.

```bash
pnpm install
pnpm dev
```

Open [the local portfolio](http://localhost:3000).

## Atomic Design

| Layer | Location | Responsibility |
| --- | --- | --- |
| Atoms | [components/atoms](components/atoms) | Small UI primitives such as `PrimaryLink`, `GlassIcon`, and `LocalizedText`. |
| Molecules | [components/molecules](components/molecules) | Related controls or content, such as `SkillRow`, `ExperienceCard`, and `PreferencesGroup`. |
| Organisms | [components/organisms](components/organisms) | Complete sections and site regions such as `ExpertiseSection`, `SiteHeader`, and `SiteFooter`. |
| Templates | [components/templates](components/templates) | Page layout and content slots for the homepage. |
| Pages | [app](app) | Next.js route entry points that supply actual content and regions to the templates. |

For example, [the shared homepage](components/templates/portfolio-home.tsx) places `ExpertiseSection` into `HomeTemplate`. The section owns the expanded item and renders a `SkillRow` for each discipline. Each row uses `GlassIcon` and `LocalizedText` to render its icon and labels.

Shared non-UI modules live in [lib](lib): [portfolio](lib/portfolio) contains section anchors, site URLs, social metadata, and the hero startup script; [preferences](lib/preferences) contains theme settings and browser storage logic. Translation catalogs and locale state live in [i18n](i18n).

## Interface and assets

- On phones and portrait tablets, the section navigation moves from the header to a bottom bar.
- [Global styles](app/globals.css) define the palette, typography, responsive layouts, and interaction states. See [DESIGN.md](DESIGN.md) for the design reference.
- `public/art/` contains the two responsive versions of the glass-brace artwork. `public/assets/` contains the motion modules and the five core technology logos. Interface icons use `lucide-react`. The stacked brand mark is defined in [components/atoms/brand-mark.tsx](components/atoms/brand-mark.tsx).
- `public/fonts/` contains Be Vietnam Pro for headings and text, JetBrains Mono for compact technical labels, and their licenses.

## Content and preferences

Update [the English catalog](i18n/en.ts) and [the Vietnamese catalog](i18n/vi.ts) together, including metadata. The English catalog defines the translation keys. Use the [portfolio content guide](docs/portfolio-content.md) when updating professional claims.

The homepage is generated in English at `/` and Vietnamese at `/vi/`. The language switcher links to those URLs. Dark, Light, and System appearance are saved in browser storage. Dark is the default.

## Build and deploy

Build the static site.

```bash
pnpm build
```

The export includes `index.html`, `vi/index.html`, `404.html`, and the site assets. Next.js generates the default `404.html` fallback for unknown URLs.

- **Netlify** picks up [netlify.toml](netlify.toml) when you connect the repository. It builds and publishes `out/`.
- **GitHub Pages** uses the [Pages workflow](.github/workflows/pages.yml) after you select **GitHub Actions** as the publishing source under **Settings → Pages**. The workflow gets the domain and repository path from Pages.
- **Other static hosts** can build with `SITE_URL` set to the public origin for canonical and alternate language URLs. For a subdirectory deployment, also set `NEXT_PUBLIC_BASE_PATH` to the prefix without a trailing slash, for example `/portfolio`.

Set `SITE_URL` to the final public origin for production builds (for example, `https://example.com`, without the deployment path). The export uses it for canonical URLs, bilingual sitemap entries, and absolute social preview image URLs. Without it, the local build does not advertise a public URL.

Crawlers look for `robots.txt` at the origin root. On GitHub Pages project sites such as `/portfolio/`, submit the project’s `/portfolio/sitemap.xml` URL directly in Google Search Console; the exported `/portfolio/robots.txt` is not the origin's robots file.
