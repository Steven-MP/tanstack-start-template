# TanStack Start — GitHub Pages Template

A batteries-included template for building and deploying static sites to GitHub Pages. Built on TanStack Start with Bun, Tailwind CSS, shadcn/ui, and Remix Icons.

---

## What's included

- **TanStack Start** — full-stack React framework (pre-rendered to static HTML for GitHub Pages)
- **TanStack Router** — type-safe file-based routing
- **TanStack Query** — async state management, ready to use
- **Tailwind CSS v4** — utility-first styling with dark mode support
- **shadcn/ui** — pre-installed UI component primitives
- **Remix Icons** — icon library via `@remixicon/react`
- **Biome** — linting and formatting
- **Bun** — package manager and test runner
- **GitHub Actions** — automated build + deploy pipeline (tests must pass before deploy)

---

## Quick start

```bash
# 1. Clone or use this template
git clone https://github.com/your-username/your-repo.git
cd your-repo

# 2. Install dependencies
bun install

# 3. Start the dev server
bun run dev
```

The dev server starts at `http://localhost:3000`.

---

## Customising your site

Almost all content is in a single file — **`src/config/site.ts`**. Open it and update:

| Field | What it controls |
|---|---|
| `name` | Site name in the navbar and browser tab |
| `description` | Default meta description |
| `author` | Footer copyright line |
| `tagline` | Footer right-hand label |
| `github` | GitHub icon link in the navbar |
| `meta.title` / `meta.description` | `<head>` meta tags |
| `hero.*` | Headline, subheading, kicker, and both CTA buttons |
| `features.items` | Feature cards — title, description, and icon |
| `cta.*` | Bottom call-to-action section |
| `about.*` | About page copy |

### Changing icons

Icons use [Remix Icons](https://remixicons.com). Import any icon from `@remixicon/react` and drop it into the `features.items` array in `src/config/site.ts`:

```ts
import { RiLeafLine } from "@remixicon/react";

items: [
  { icon: RiLeafLine, title: "Sustainable", description: "..." },
]
```

### Adding a route

Create a file in `src/routes/` — TanStack Router picks it up automatically:

```tsx
// src/routes/contact.tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({ component: Contact });

function Contact() {
  return <main className="page-wrap px-4 py-12">...</main>;
}
```

Then add it to the nav in `src/components/Header.tsx`.

### Adding shadcn components

```bash
bunx shadcn@latest add card
```

---

## Available scripts

| Command | Description |
|---|---|
| `bun run dev` | Start dev server on port 3000 |
| `bun run build` | Build static site to `.output/public/` |
| `bun run preview` | Preview the production build locally |
| `bun run test` | Run tests with Bun |
| `bun run test:watch` | Run tests in watch mode |
| `bun run lint` | Lint with Biome |
| `bun run format` | Format with Biome |
| `bun run check` | Lint + format check |

---

## Deploying to GitHub Pages

### First-time setup

1. Push your repo to GitHub.
2. Go to **Settings → Pages → Source** and select **GitHub Actions**.
3. Push a commit to `main` — the workflow runs automatically.

The deploy pipeline is:

```
push to main → run tests → build static site → deploy to Pages
```

Deployment only proceeds if all tests pass.

### Custom domain

Add a `CNAME` file to the `public/` directory containing your domain:

```
yourdomain.com
```

Then configure your DNS and set the custom domain in **Settings → Pages**.

### Subdirectory deployments

If your site is served from `https://username.github.io/repo-name/` (not a custom domain or org root), the router's base path needs to match. Set it in `src/router.tsx`:

```ts
basepath: "/repo-name",
```

---

## Environment variables

Variables are validated at build time using [T3 Env](https://env.t3.gg/). Add new variables in `src/env.ts`:

```ts
client: {
  VITE_APP_TITLE: z.string().optional(),
}
```

Then use them anywhere:

```ts
import { env } from "#/env";
console.log(env.VITE_APP_TITLE);
```

---

## Agent skills

This template ships with [Claude Code](https://claude.ai/code) skills pre-installed in `.agents/skills/`:

| Skill | Purpose |
|---|---|
| `shadcn` | Guidance for adding and composing shadcn/ui components |
| `tanstack-router-best-practices` | Type-safe routing patterns |
| `tanstack-query-best-practices` | Data fetching and caching patterns |
| `tanstack-start-best-practices` | Server functions, SSR, and deployment |
| `tanstack-integration-best-practices` | Combining TanStack libraries |
| `typescript-clean-code` | Code quality standards |

---

## Tech stack

| Tool | Version |
|---|---|
| React | 19 |
| TanStack Start | latest |
| TanStack Router | latest |
| TanStack Query | latest |
| Tailwind CSS | 4 |
| Bun | latest |
| TypeScript | 5 |
| Biome | 2 |
