# Shaik Saniya — Personal Developer Portfolio

A bespoke, editorial software engineering portfolio built for **Shaik Saniya** (Computer Science Engineering student & aspiring Software Developer, Vijayawada, India). Designed around a **Luxury Feminine Minimalism × Modern Technology** visual system with full light/dark theming, a custom `SS` monogram, subtle interactive 3D hero geometry, shareable project case studies, skill-to-project discovery, a command palette (`Ctrl+K` / `Cmd+K`), an in-browser privacy-safe resume viewer, and a recruiter-ready print stylesheet.

---

## Technology Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + CSS Custom Properties (`src/styles/theme.css`)
- **Typography:** Cormorant Garamond, Manrope, and JetBrains Mono (self-hosted via `@fontsource`)
- **Motion & 3D:** Framer Motion, GSAP (`ScrollTrigger`), and dynamically loaded Three.js (with adaptive mobile/low-power/reduced-motion SVG fallback)
- **Icons & SEO:** Lucide React, React Helmet Async, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`
- **Serverless Contact Handlers:** Vercel (`api/contact.ts`) and Netlify (`netlify/functions/contact.ts`)

---

## Project Structure

```text
├── api/
│   └── contact.ts                  # Vercel serverless contact endpoint
├── netlify/
│   └── functions/
│       └── contact.ts              # Netlify serverless contact endpoint
├── public/
│   ├── certificates/               # Optional certificate scans/images
│   ├── favicon/                    # SS SVG/PNG favicons & webmanifest
│   ├── images/                     # Optional portrait / static images
│   ├── projects/                   # Real WebP project screenshots
│   ├── resume/
│   │   └── Shaik_Saniya_Resume.pdf # Privacy-safe public resume PDF
│   ├── og-image.png                # Social sharing preview card
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── animations/             # Reveal, CountUpNumber, HeroSculpture3D & Fallback
│   │   ├── common/                 # SSMonogram, Preloader, CommandPalette, PrintResumeSheet, Toast
│   │   ├── contact/                # Validated ContactForm with honeypot & fallback
│   │   ├── navigation/             # Floating smart-hide Navbar + progress indicator
│   │   ├── projects/               # ProjectShowcase & ProjectCaseStudyModal
│   │   └── resume/                 # Interactive ResumeViewerModal
│   ├── data/
│   │   └── portfolio.ts            # Centralized strongly-typed portfolio content
│   ├── hooks/                      # useTheme, useActiveSection, useScrollProgress, useReducedMotion
│   ├── sections/                   # Hero, About, Projects, Skills, Education, Certifications, Contact, Footer
│   ├── styles/                     # theme.css, index.css, print.css
│   ├── types/
│   │   └── portfolio.ts            # TypeScript data interfaces
│   └── utils/                      # share.ts, cn.ts
├── .env.example
├── netlify.toml
└── vercel.json
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Optional environment configuration:**
   Copy `.env.example` to `.env.local` and adjust `VITE_SITE_URL` if testing production metadata locally:
   ```bash
   cp .env.example .env.local
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Type-check and build for production:**
   ```bash
   npm run typecheck
   npm run build
   npm run preview
   ```

---

## Deployment Instructions

### Option A: Deploy to Vercel (Recommended)

1. Push this repository to GitHub (or deploy directly with `npx vercel`).
2. Import the repository in **Vercel** (`Framework Preset: Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. `vercel.json` is preconfigured for SPA routing (`/projects/:slug` refreshes cleanly), security headers, and `/api/contact`.
4. **Enable live contact form emails (optional):**
   In **Vercel Project Settings → Environment Variables**, add:
   - `RESEND_API_KEY` — Server-side API key from [Resend](https://resend.com/)
   - `CONTACT_TO_EMAIL` — `shaiksaniya36525@gmail.com`
   - `CONTACT_FROM_EMAIL` — Verified sender address (or `Portfolio Contact <onboarding@resend.dev>` for testing)
   - `VITE_SITE_URL` — Your production URL (e.g., `https://shaiksaniya.vercel.app`)

   > If `RESEND_API_KEY` is not set, the contact form cleanly guides visitors to a pre-filled direct email action (`mailto:`) and clipboard copy fallback without displaying fake delivery messages.

### Option B: Deploy to Netlify

1. Import the repository in **Netlify**.
2. `netlify.toml` automatically sets:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
   - Redirect `/api/contact` → `/.netlify/functions/contact` and SPA fallback rewrites.
3. In **Netlify Site Configuration → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `VITE_SITE_URL`.

---

## Asset Replacement & Content Updates

All portfolio content lives in a single typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

### 1. Updating the Public Resume PDF
- Replace `public/resume/Shaik_Saniya_Resume.pdf` with an updated privacy-safe PDF (keep filename `Shaik_Saniya_Resume.pdf`, or update `brand.resumeUrl` / `brand.resumeFilename` in `src/data/portfolio.ts`).
- **Privacy reminder:** Do not upload personal phone numbers, residential addresses, dates of birth, family details, or ID numbers into the public PDF.

### 2. Updating Project Screenshots
- Place optimized `.webp` or `.avif` screenshots in `public/projects/`.
- Update the `screenshots` array on each project inside `src/data/portfolio.ts`.
- If a project has no screenshots (`screenshots: []`), `ProjectShowcase` automatically renders an editorial typography cover.

### 3. Adding or Updating Certificates
- Certificate entries and gallery metadata live in [`src/data/certificates.ts`](src/data/certificates.ts).
- Place privacy-safe WebP assets under `public/certificates/thumbnails/` (lightweight gallery cards) and `public/certificates/full/` (high-resolution document viewer).
- **Privacy reminder:** Always redact college/examination roll numbers and sensitive QR verification tokens in public display copies before placing files in `public/certificates/`.
- Add a new `Certificate` object to `RAW_CERTIFICATES` in `src/data/certificates.ts` (`isPublished: true`, unique `id`, `priority` order). Total counts, category filter tabs, and viewer navigation update automatically with zero component changes.
- Only set `featured: true` on the single certificate showcased on the homepage; if omitted, the highest-priority published entry is chosen automatically.

### 4. Adding a Personal Portrait (Optional)
- Currently the Hero section renders a custom `Three.js` lavender-glass sculptural composition with the `SS` monogram (and SVG fallback on mobile/reduced-motion).
- If you later add Saniya's verified portrait image under `public/images/`, you can reference `brand.avatarImage` inside `HeroSection.tsx`.

### 5. Updating Canonical URL, Sitemap & Robots
- Update `https://shaiksaniya.vercel.app` in `public/robots.txt`, `public/sitemap.xml`, and `VITE_SITE_URL` once your custom domain is live.
