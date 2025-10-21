# Next.js 14 A11y + Tailwind + Vercel Starter

This repository bootstraps a Next.js 14 app (App Router, TypeScript, Tailwind CSS, ESLint + Prettier) with accessibility tooling and Vercel deployment configuration. The app is configured for static export.

## Features

- Next.js 14 with App Router and `src/` directory
- TypeScript configured with strict settings and `@/*` path alias
- Tailwind CSS with a high-contrast palette, responsive font scale, and motion-reduction support
- ESLint with Next.js, TypeScript, `jsx-a11y`, and Prettier integration
- Husky + lint-staged pre-commit formatting and linting
- Vercel configuration for static deployments (output directory `out`)

## Getting started

Prerequisites:
- Node.js 18+ (recommended LTS)
- pnpm (recommended): `npm i -g pnpm`

Install dependencies and run dev server:

```bash
pnpm install
pnpm dev
```

Build (static export to `out`):

```bash
pnpm build
```

Lint and type-check:

```bash
pnpm lint
pnpm type-check
```

## Accessibility defaults

- Global `<html lang="en">`
- Skip link to `#main-content`
- Landmarks for `header`, `main`, `footer`
- Reduced motion styles for users that prefer less animation

## Notes

- MDX support placeholder is enabled via `pageExtensions` and the `experimental` section in `next.config.js`. Add `@next/mdx` if/when MDX pages/components are introduced.
- The project is configured with `output: 'export'` for static deployments. On Vercel, `pnpm build` will generate the `out/` directory.
