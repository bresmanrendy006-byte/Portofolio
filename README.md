# Rendy Bresman S | Developer Portfolio

Personal portfolio of Rendy Bresman S, a D3 Information Technology student at Institut Teknologi Del. It showcases projects and certificates, with a custom animated look instead of a template.

**Live site:** https://rendybresmans.vercel.app

## Features

- Hero section with a cartoon character that changes pose on hover or tap, and an image-based parallax scene (scroll and cursor)
- Pixel "R" preloader with a zoom-in intro (skipped when the user prefers reduced motion)
- Navbar swing character and a running character that follows scroll progress and flips direction when scrolling up (both shown from the `sm` breakpoint up)
- Project pages with an image gallery and lightbox
- Certificates section with lightbox
- Contact form that sends email through the Resend API, with Zod validation, an in-memory rate limit, and a honeypot field
- Light and dark mode, responsive down to about 375 px
- Custom 404 page, sitemap, robots.txt, and generated Open Graph image

## Tech stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS v4
- framer-motion, next-themes, lucide-react, zod
- Resend (called with `fetch`, no SDK)
- Deployed on Vercel

## Performance

Lighthouse, Mobile, measured on the live site in Incognito (2 runs):

| Run | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|-----|-------------|---------------|----------------|-----|-----|-----|-----|-----|
| 1   | 96          | 100           | 100            | 100 | 1.0 s | 1.4 s | 120 ms | 0 |
| 2   | 97          | not recorded  | not recorded   | not recorded | 1.0 s | 1.3 s | 100 ms | 0 |

Scores vary between runs.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check a production build:

```bash
npm run build
npm start
```

## Environment variables

Create a `.env.local` file (it is git-ignored). Names only, set your own values:

```
NEXT_PUBLIC_SITE_URL=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
```

- `NEXT_PUBLIC_SITE_URL`: public site URL, used for metadata
- `RESEND_API_KEY`: API key from Resend, used by `/api/contact`
- `CONTACT_TO_EMAIL`: address that receives contact form messages

Never commit real values.

## Project structure

```
app/          routes, layout, API route (/api/contact)
components/   UI components (hero, navbar, gallery, preloader, ...)
lib/          project and certificate data, contact form schema
public/       character poses, scene layers, project and certificate images
```

## Author

Rendy Bresman S