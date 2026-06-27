# AI Platform

A modern landing-page style web app built with **Next.js (App Router)**, **React**, and **Tailwind CSS v4**.

## Tech Stack

- Next.js `16.2.9`
- React `19.2.4`
- Tailwind CSS `^4`
- ESLint `^9` with `eslint-config-next`

## Project Structure

```text
.
├── public/
│   └── assets/                # SVG icons used across the UI
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout
│   │   ├── page.js            # Home page entry
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable UI sections/components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── FeatureSection.jsx
│   │   ├── PricingSection.jsx
│   │   ├── PricingCard.jsx
│   │   ├── Testimonials.jsx
│   │   ├── BentoGrid.jsx
│   │   ├── CTA.jsx
│   │   ├── Footer.jsx
│   │   └── BackToTop.jsx
│   └── utils/
│       ├── pricingMatrix.js   # Pricing configuration/data
│       └── calculatePrice.js  # Price calculation helper
├── next.config.mjs
├── postcss.config.mjs
├── eslint.config.mjs
└── jsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or yarn/pnpm/bun)

### Install

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Notes

- This repo currently contains a front-end Next.js app (no backend service code in this repository).
- Static icons are stored in `public/assets`.
