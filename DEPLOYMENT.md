# Hauloom Relocations — Production Deployment Guide

## Project summary

| Property | Value |
|---|---|
| Framework | Next.js 15.1.6 (App Router) |
| Language | JavaScript only (no TypeScript) |
| Styling | Tailwind CSS 3.4 |
| Node requirement | ≥ 18.18.0 |
| Package manager | npm ≥ 9 |

---

## 1. Local development

```bash
# Clone and install
git clone <your-repo-url> hauloom-relocations
cd hauloom-relocations
npm install

# Start the dev server
npm run dev
# → http://localhost:3000
```

---

## 2. Before every deployment

### 2a. Required: update `config/site.js`

Every customer-facing string lives in `config/site.js`. Before going live:

```js
// config/site.js
company: {
  phone:    "+91 98100 23456",    // real number
  whatsapp: "+919810023456",      // no spaces, no +, must start with country code
  email:    "care@hauloom.com",   // real inbox
  salesEmail: "quotes@hauloom.com",
  address: { ... },               // real address
},
seo: {
  siteUrl: "https://www.hauloom.com",   // ← exact domain, no trailing slash
  ogImage: "https://...",               // absolute URL to a real 1200×630 image
},
```

### 2b. Required: replace verification codes in `app/layout.js`

```js
// app/layout.js — verification object
verification: {
  google: "REPLACE_WITH_GOOGLE_VERIFICATION_CODE",  // from Google Search Console
  other:  { "msvalidate.01": ["REPLACE_WITH_BING_VERIFICATION_CODE"] },
},
```

Get your Google code at → https://search.google.com/search-console  
Get your Bing code at → https://www.bing.com/webmasters

### 2c. Required: swap form submissions from demo to real API

Both `QuoteForm.jsx` and `ContactForm.jsx` simulate a network call with `setTimeout`. Replace before launch:

```js
// components/QuoteForm.jsx — onSubmit function
// BEFORE (demo):
await new Promise((r) => setTimeout(r, 1200));

// AFTER (real endpoint):
const res = await fetch("/api/quote", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});
if (!res.ok) throw new Error("Submission failed");
```

Create `app/api/quote/route.js` and `app/api/contact/route.js` to handle the POSTs. Consider forwarding to an email service (Resend, SendGrid) or a CRM webhook.

---

## 3. Production build

```bash
# Lint check
npm run lint

# Production build (outputs to .next/)
npm run build

# Preview the production build locally
npm start
# → http://localhost:3000
```

### Bundle analysis (optional)

```bash
npm run analyze
# Opens two interactive treemap reports for server and client bundles
```

---

## 4. Deploying to Vercel (recommended)

Vercel has zero-config support for Next.js 15 App Router, including:
- Automatic `sitemap.xml` and `robots.txt` serving
- Edge CDN for static assets and ISR pages
- Image optimisation via `next/image`

```bash
npm i -g vercel
vercel login
vercel --prod
```

Or connect the GitHub repo in the Vercel dashboard:
1. Import → select repo → Framework: Next.js (auto-detected)
2. Root directory: `.` (leave default)
3. Build command: `npm run build` (auto-detected)
4. Output directory: `.next` (auto-detected)
5. Add environment variables (see Section 5)
6. Deploy

### Custom domain

Vercel Dashboard → Project → Settings → Domains → Add domain → follow DNS instructions.

---

## 5. Environment variables

No secrets are required for the base deployment (the Google Maps embed uses
the key-free `?q=...&output=embed` endpoint). Add these when connecting real backends:

| Variable | Required for | Example |
|---|---|---|
| `FORM_SUBMISSIONS_EMAIL` | Email forwarding from API routes | `ops@hauloom.com` |
| `RESEND_API_KEY` | Resend email service in API routes | `re_...` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Ads pixel | `123456789` |

Set in Vercel: Dashboard → Project → Settings → Environment Variables.  
For local dev, create `.env.local` (never commit this file):

```bash
FORM_SUBMISSIONS_EMAIL=ops@hauloom.com
RESEND_API_KEY=re_...
```

---

## 6. Deploying to a self-hosted VPS / server

### Option A — Node.js process (e.g. PM2)

```bash
# On the server
npm ci
npm run build

# Install PM2 globally
npm i -g pm2

# Start the production server
pm2 start npm --name "hauloom" -- start
pm2 save
pm2 startup   # follow the printed instructions to enable on reboot
```

### Option B — Docker

```dockerfile
# Dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

Add `output: "standalone"` to `next.config.js` to enable standalone output mode for Docker.

### Nginx reverse-proxy (self-hosted)

```nginx
server {
  listen 80;
  server_name hauloom.com www.hauloom.com;
  return 301 https://$host$request_uri;
}

server {
  listen 443 ssl http2;
  server_name hauloom.com www.hauloom.com;

  ssl_certificate     /etc/letsencrypt/live/hauloom.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/hauloom.com/privkey.pem;

  location / {
    proxy_pass         http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header   Upgrade $http_upgrade;
    proxy_set_header   Connection 'upgrade';
    proxy_set_header   Host $host;
    proxy_cache_bypass $http_upgrade;
    proxy_set_header   X-Real-IP $remote_addr;
    proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header   X-Forwarded-Proto $scheme;
  }

  # Cache static assets
  location /_next/static/ {
    proxy_pass http://localhost:3000;
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}
```

---

## 7. Pre-launch checklist

### SEO

- [ ] `seo.siteUrl` in `config/site.js` set to exact production domain
- [ ] Google Search Console verification code added to `app/layout.js`
- [ ] Bing Webmaster verification code added to `app/layout.js`
- [ ] Submit `https://www.hauloom.com/sitemap.xml` to Search Console
- [ ] Test rich results at https://search.google.com/test/rich-results
- [ ] Verify Open Graph at https://www.opengraph.xyz
- [ ] Verify Twitter Card at https://cards-dev.twitter.com/validator

### Performance

- [ ] Run Lighthouse audit → target: Performance ≥ 90, Accessibility ≥ 95
- [ ] Run https://pagespeed.web.dev on production URL
- [ ] Confirm all `next/image` components use correct `sizes` attributes
- [ ] Confirm `loading="lazy"` on all below-the-fold images

### Forms & integrations

- [ ] QuoteForm POST connected to real API route
- [ ] ContactForm POST connected to real API route  
- [ ] WhatsApp number (`company.whatsapp`) tested end-to-end
- [ ] Google Maps iframe loading correctly with real address
- [ ] Form success emails arriving in the right inbox

### Content

- [ ] All phone numbers tested (click-to-call on mobile)
- [ ] All email links open correct client
- [ ] Social media URLs point to real active accounts
- [ ] Testimonial names and quotes are approved for publication
- [ ] Team photos and bios reviewed and approved
- [ ] Pricing (`priceFrom` in each service) reflects current rates

### Legal

- [ ] `/privacy-policy` page created (placeholder route exists in footer nav)
- [ ] `/terms-of-service` page created
- [ ] `/refund-policy` page created
- [ ] GSTIN displayed in footer verified against GST portal
- [ ] IBA registration number active and current

### Browser & device

- [ ] Tested on Chrome, Safari, Firefox (desktop)
- [ ] Tested on iOS Safari (iPhone 13+)
- [ ] Tested on Android Chrome
- [ ] Dark mode toggled and verified on all major pages
- [ ] Navbar mobile drawer opens and closes correctly
- [ ] Lightbox opens, navigates and closes on touch devices
- [ ] ScrollToTop appears after scrolling and progress ring fills

---

## 8. Adding Google Analytics 4

```bash
npm install @next/third-parties
```

In `app/layout.js`:

```js
import { GoogleAnalytics } from "@next/third-parties/google";

// Inside <body>, after <ScrollToTop />:
{process.env.NEXT_PUBLIC_GA_ID && (
  <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
)}
```

---

## 9. Adding a new service

1. Add a new object to the `services` array in `config/site.js` following the existing shape (id, slug, icon, title, shortDescription, description, image, features, idealFor, turnaround, priceFrom, faqs).
2. The following update automatically:
   - `/services` index page (ServiceGrid)
   - `/services/[slug]` detail page (generateStaticParams + ServiceDetails)
   - Navbar Services link (scrolls to homepage Services section)
   - Footer Services column (Footer.jsx generates from `siteConfig.services`)
   - Sitemap (app/sitemap.js iterates `siteConfig.services`)
   - Organization JSON-LD offer catalog (lib/schemas.js)

No other files need to be touched.

---

## 10. Adding a new city

1. Add a new object to `serviceAreaDetails` in `config/site.js` following the existing shape.
2. The following update automatically:
   - `company.serviceAreas` (derived via `.map(a => a.city)`)
   - `siteConfig.serviceAreas` (the rich object used by `/service-areas`)
   - `/service-areas` page (all sections)
   - Homepage coverage ticker and search (`sections/CoverageAreas.jsx`)
   - Organization JSON-LD `areaServed` (lib/schemas.js)
   - LocalBusiness JSON-LD

---

## 11. File structure reference

```
hauloom-relocations/
├── app/
│   ├── about/page.js
│   ├── contact/page.js
│   ├── fleet/page.js
│   ├── gallery/page.js
│   ├── get-quote/page.js
│   ├── service-areas/page.js
│   ├── services/
│   │   ├── page.js
│   │   └── [slug]/page.js
│   ├── globals.css
│   ├── layout.js           ← root layout, 4 site-wide JSON-LD schemas
│   ├── not-found.js
│   ├── page.js             ← homepage
│   ├── robots.js           ← /robots.txt
│   └── sitemap.js          ← /sitemap.xml
├── components/
│   ├── Button.jsx
│   ├── CTAButton.jsx
│   ├── Container.jsx
│   ├── ContactForm.jsx
│   ├── FleetCard.jsx
│   ├── FleetGrid.jsx
│   ├── Footer.jsx
│   ├── GalleryGrid.jsx
│   ├── GoogleMap.jsx
│   ├── Lightbox.jsx
│   ├── Navbar.jsx
│   ├── QuoteForm.jsx
│   ├── ScrollToTop.jsx
│   ├── SectionHeader.jsx
│   ├── ServiceCard.jsx
│   ├── ServiceDetails.jsx
│   ├── ServiceGrid.jsx
│   ├── ThemeToggle.jsx
│   └── theme-provider.js
├── lib/
│   ├── metadata.js         ← generatePageMetadata, buildBreadcrumbs
│   └── schemas.js          ← all JSON-LD schema builders
├── sections/
│   ├── CTASection.jsx
│   ├── CoverageAreas.jsx
│   ├── FAQPreview.jsx
│   ├── FleetPreview.jsx
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── MapPreview.jsx
│   ├── QuickQuoteForm.jsx
│   ├── ServicesPreview.jsx
│   ├── Testimonials.jsx
│   └── WhyChooseUs.jsx
├── config/
│   └── site.js             ← single source of truth for all content
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
```
