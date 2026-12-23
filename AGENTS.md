## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project
Portfolio gallery site for Ocean Flower Photography (a photographer's business). Read `spec.md` before planning any task. If a request conflicts with the spec, stop and ask.

## Commands
- Build (the "done" check): `npm run build`. Run it after every change; it must pass before you say a task is done. Show me the output.
- Tests: none yet. Once they exist, run them too and show the output.
- Dev server: `astro dev --background` (see above)

## How we work
- One small, related group of tasks per branch (one commit per task). Don't commit or push. I review the diff and commit.
- Follow the patterns in the official Astro docs. Search the astro-docs MCP before using any Astro API you're unsure of.
- No new dependencies without asking first: name the package and why.
- Keep code simple enough for me to explain every line. No abstractions for one-time use.
- Don't swallow errors. Let them throw. Bad data (a missing image, an unknown slug) should fail the build loudly, not render a broken page.
- Correctness and clarity over speed. Prefer simple, well-known patterns over clever ones.
- Don't guess. If a requirement is ambiguous, ask. If you assume something, say so explicitly.
- Explain the reasoning behind any non-trivial decision.
- If you're unsure code is right, don't present it as done. Say what you're unsure about and what the risks or alternatives are.
- No emoji anywhere: code, commit messages, or replies.
- Never commit secrets (`.env` files, API keys, tokens). If a future feature needs a key, it goes in environment variables, never in the repo.

## Debugging
- Before changing code for a visual or CSS bug, confirm which version I'm looking at (local dev server, `astro preview`, a Netlify deploy preview, or the live site) and that it has the latest code. Many "bugs" are a stale build or the wrong URL.
- When working with loaded data (glob results, and later any API or CMS), log and check the first few items before building on them: right files, right fields, nothing missing or mangled.

## Project conventions
- Galleries: `src/pages/galleries/[gallery].astro`. The list of galleries is in its `getStaticPaths()`.
- Photos: `src/assets/photos/gallery-images/<gallery-slug>/` for galleries, `src/assets/photos/home-showcase/` for the home page's featured work, named `01-description.jpg`. The number sets the order, and the name becomes the default alt text. `src/assets/photos/home/` holds the hero, the About photo and the gallery link photos.
- Photo grid and full-screen viewer: `src/components/PhotoGrid.astro`, used by the gallery pages and the home page. Its `folder` prop is a path under `src/assets/photos/`. One per page: the viewer script doesn't support more.
- Styling: plain CSS in component `<style>` blocks. No Tailwind (for now).
- Match the existing code style (single quotes).

## Design rules
- No gradients, glassmorphism, emoji, icon feature cards or marketing words.
- Home page: the design is final (2026-12-22). Build it from "Home page design" in `spec.md`, which has the sizes and the mockup to match. Ask before changing the design.
- Fonts: Cormorant Garamond for the logo and headings, Inter for body text and nav. Weight 400 only, so set `font-weight: 400` on headings.
- Colors (chosen for now, may still change): page `#fbfaf7`, gallery band `#f0ebe1`, text `#24211d`, quieter text `#6d675e`, footer line `#e2ddd2`, white on the hero photo.
- Ask before changing a font or color, or adding a new one.
- Never write copy. Use `PLACEHOLDER` text.

## Gotchas
- Header nav links are hand-written for now, so gallery slugs live in three places: the header, `getStaticPaths()` and `galleryLinks` in `src/pages/index.astro`. If you add or rename a gallery, update all three. We may later replace the hand-written links (for example, generating them from a shared gallery list). Don't make that change unless asked.
