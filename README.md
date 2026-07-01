# Eversoft

Single-page Vite React app for a custom embroidery business.

## Features

- Responsive single-scroll layout
- Home, Products, Gallery, Custom Order, About, FAQ and Contact sections
- Framer Motion animations
- React Hook Form validation
- SEO metadata, Open Graph, Twitter Cards and JSON-LD structured data
- `robots.txt`, `sitemap.xml`, Vercel config and production build splitting

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The Custom Order form is frontend-only for now. Backend integration can be added later.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Vercel Deployment

The project includes `vercel.json` for Vite static hosting.

Production build output is `dist`.
