# Shree Karni Cargo — Website

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before going live — replace placeholders

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, address, hours, Google Maps embed | `src/lib/site.ts` → `contact` |
| Social profile URLs | `src/lib/site.ts` → `social` |
| Homepage statistics (then set `statsArePlaceholders: false`) | `src/lib/site.ts` → `stats` |
| Enable LocalBusiness structured data | `src/lib/site.ts` → `businessDetailsVerified: true` |
| Rating summary (then `ratingsArePlaceholders: false`) | `src/lib/site.ts` → `ratings` |
| Freight rate card ranges (null = "Quote on request") | `src/lib/site.ts` → `rateCard` |
| Cities served (then `coverageIsPlaceholder: false`) | `src/lib/site.ts` → `coverage` |
| Homepage reviews | `src/lib/home.ts` → `homeReviews` |
| Testimonials (then remove the "Sample" badge) | `src/lib/content.ts`, `src/components/sections/Testimonials.tsx` |
| Company story / credentials | `src/app/about/page.tsx` |
| Deliver form enquiries (email/CRM) | `src/app/api/enquiry/route.ts` (currently validates + logs only) |
| Production domain (canonical URLs, sitemap, OG) | env `NEXT_PUBLIC_SITE_URL=https://your-domain` |

## Structure

```
src/
  app/                 routes (home, services/[slug], about, pricing, blog/[slug], contact, api/enquiry, sitemap, robots, OG image)
  components/
    layout/            Header (sticky, mega-dropdown, mobile drawer), Footer, TopBar, Logo
    sections/          Hero, Stats, ServicesOverview, AboutSplit, WhyChooseUs, Process, Network, Testimonials, CTABanner, PageHero, FAQ
    cards/             ServiceCard, BlogCard
    forms/             QuoteForm, ContactForm, shared fields + validation hook
    motion/            Reveal / Stagger, CountUp, MotionProvider (respects reduced motion)
    ui/                primitives (Button, Badge, SectionHeading, Container…), brand icons
  lib/                 site config, services, blog posts, content, validation, SEO helpers
```

Design tokens (colours, fonts, radii, shadows) live in `src/app/globals.css` under `@theme`.
Photos are Unsplash images stored in `public/images/`; the original logo is kept in `assets/logo-original.png`.
