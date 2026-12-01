# Loc Hoang portfolio

A single-page portfolio for hiring teams. It presents Loc Hoang’s JavaScript engineering work through an overview, technical expertise, a feature delivery workflow, and professional experience by domain.

## Local development

Install dependencies and start the development server.

```bash
pnpm install
pnpm dev
```

Open [the local portfolio](http://localhost:3000).

## Interface and assets

- The [homepage](app/page.tsx) contains the four sections and the language and appearance controls. The desktop navigation sits in the sticky header. On phones and portrait tablets it moves to a bottom bar.
- [Global styles](app/globals.css) define the palette, typography, responsive layouts, and interaction states. See [DESIGN.md](DESIGN.md) for the design reference.
- `public/art/` contains the two responsive versions of the glass-brace artwork. `public/assets/` contains the motion modules and the five core technology logos. Interface icons use `lucide-react`. The stacked brand mark is defined in [components/brand-mark.tsx](components/brand-mark.tsx).
- `public/fonts/` contains Be Vietnam Pro for headings and text, JetBrains Mono for compact technical labels, and their licenses.

## Content and preferences

Update [the English catalog](app/i18n/en.ts) and [the Vietnamese catalog](app/i18n/vi.ts) together, including metadata and 404 copy. The English catalog defines the translation keys. Use the [portfolio content guide](docs/portfolio-content.md) when updating professional claims.

The static HTML starts in English. Visitors can switch to Tiếng Việt and choose Dark, Light, or System appearance in the header. Both preferences are saved in browser storage. Dark is the default.

## Build and deploy

Build the static site.

```bash
pnpm build
```

Publish `out/` on a static host. The export includes `index.html`, `404.html`, and the site assets. Configure the host to serve `404.html` for unknown URLs.
