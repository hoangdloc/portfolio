# portfolio

My personal portfolio website showcasing my skills, professional experience, and projects as a Software Engineer.

## Getting Started

Run the local development server.

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

Onest and JetBrains Mono are self-hosted in `public/fonts/`. Geist provides fallback glyphs for Vietnamese.

## Translation copy

Edit English copy in `app/i18n/en.ts`. Add approved Vietnamese strings under the same keys in `app/i18n/vi.ts`. The language switch uses English for each missing key. The fallback notice disappears when the Vietnamese catalog is complete.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Build and deploy

Build the static site.

```bash
pnpm build
```

Publish the generated `out/` directory on a static host. Next.js generates the HTML, CSS, and JavaScript during the build, so the host only needs to serve files. Nested routes use directory indexes such as `out/projects/index.html`.
