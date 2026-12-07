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
| Templates | [components/templates](components/templates) | Page layout and content slots for the homepage and 404. |
| Pages | [app](app) | Next.js route entry points that supply actual content and regions to the templates. |

For example, [the homepage](app/page.tsx) places `ExpertiseSection` into `HomeTemplate`. The section owns the expanded item and renders a `SkillRow` for each discipline. Each row uses `GlassIcon` and `LocalizedText` to render its icon and labels.

[Portfolio configuration](portfolio) contains section anchors and the hero startup script. Translation catalogs and locale state live in [i18n](i18n). Theme settings and browser storage live in [preferences](preferences).

## Interface and assets

- On phones and portrait tablets, the section navigation moves from the header to a bottom bar.
- [Global styles](app/globals.css) define the palette, typography, responsive layouts, and interaction states. See [DESIGN.md](DESIGN.md) for the design reference.
- `public/art/` contains the two responsive versions of the glass-brace artwork. `public/assets/` contains the motion modules and the five core technology logos. Interface icons use `lucide-react`. The stacked brand mark is defined in [components/atoms/brand-mark.tsx](components/atoms/brand-mark.tsx).
- `public/fonts/` contains Be Vietnam Pro for headings and text, JetBrains Mono for compact technical labels, and their licenses.

## Content and preferences

Update [the English catalog](i18n/en.ts) and [the Vietnamese catalog](i18n/vi.ts) together, including metadata and 404 copy. The English catalog defines the translation keys. Use the [portfolio content guide](docs/portfolio-content.md) when updating professional claims.

The static HTML starts in English. Visitors can switch to Tiếng Việt and choose Dark, Light, or System appearance in the header. Both choices are saved in browser storage. Dark is the default.

## Build and deploy

Build the static site.

```bash
pnpm build
```

Publish `out/` on a static host. The export includes `index.html`, `404.html`, and the site assets. Configure the host to serve `404.html` for unknown URLs.
