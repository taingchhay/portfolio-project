# Sophal Taingchhay — Portfolio

A fast, static, single-page portfolio built with Next.js (App Router), React 19, TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Structure

```
app/          layout, page, global styles, SEO routes (robots, sitemap, OG image, icon)
components/   one file per page section, plus Header, LockScreen, Screens (project mockups), Art (backdrop, lotus), icons
data/         profile.ts: all the content (edit this to change the site)
lib/          site.ts: resolves the public site URL
public/       profile.png
```

All text lives in `data/profile.ts`. Components only render it. Set `shopUrl` there to show the "Visit the live shop" button on the Flowershop project.

## Configuration

`NEXT_PUBLIC_SITE_URL` (optional) sets the canonical URL for SEO. On Vercel it falls back to the production domain automatically.

## Deploy

```bash
vercel --prod
```
