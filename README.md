# AI Platform

This is a Next.js project built with the App Router.

## Development

Install dependencies and start the local dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

Run a production build locally before deploying:

```bash
npm run build
```

If the build succeeds locally, it should deploy cleanly to Vercel.

## Deploy on Vercel

Use the repository root as the project root in Vercel.

Recommended settings:

- Framework Preset: Next.js
- Root Directory: leave empty or point it to the repository root
- Build Command: npm run build
- Install Command: npm install or leave the default auto-detected value
- Output Directory: leave empty

Environment variables are not required for the current codebase. If you add any later, enter them in the Vercel Environment Variables section for the appropriate environments.

## Project Structure

- src/app contains the Next.js pages and global styles.
- src/components contains the UI sections used on the landing page.
- src/utils contains pricing helpers and related logic.
