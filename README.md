# C.NET HOLDINGS (PVT) LTD. — Corporate Holdings Website

Production-ready Next.js App Router, TypeScript, Tailwind CSS, GSAP, Framer Motion, and D3/TopoJSON international corporate website for **C.NET HOLDINGS (PVT) LTD.**

## Site Structure
**Main group site (5 pages):** `/`, `/about`, `/businesses`, `/global-presence`, `/contact`

**Division websites (5 pages each, own navbar/footer/theme)** — opened from the **Explore** buttons:
- `/businesses/charleston-british-campus` → Home · About · Services · Gallery · Contact
- `/businesses/future-mind-life-centre` → Home · About · Services · Gallery · Contact
- `/businesses/travel-lanka-tours` → Home · About · Services · Gallery · Contact
- `/businesses/engineering-construction` → Home · About · Services · Gallery · Contact

Division copy lives in `src/config/divisionContent.ts`; colours/images in `src/config/businesses.ts`.
Animations: `src/components/motion.tsx` (fade-up, split-text typography, parallax, image reveal, counters, marquee) + Lenis smooth scroll.

## Quick Start
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
npm start
```
Push this repository to GitHub/GitLab and import into Vercel. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Vercel Environment Variables to activate live enquiry email delivery. Without credentials, the `/api/contact` endpoint explicitly returns HTTP 503 and directs users to email/WhatsApp rather than simulating delivery.

## Client Asset Swap Checklist (Before Public Launch)
1. **Official Logo**: Replace `public/brand/cnet-logo.svg` (or update `src/components/BrandLogo.tsx`) with the official C.NET Holdings logo file, preserving aspect ratio.
2. **CEO Portrait & Official Bio**: Place Dr. Chaan Wickramasinghe's official portrait at `public/brand/ceo-portrait.webp` and update `src/app/leadership/page.tsx`.
3. **Subdomain Migration**: Update `externalUrl` and toggle `NEXT_PUBLIC_USE_DIVISION_SUBDOMAINS=true` in `src/config/businesses.ts` when `campus`, `health`, `travel`, and `engineering` subdomains launch.
4. **Compliance & Verification**: Confirm WhatsApp support on `+94712669669`, confirm academic accreditations (Charleston British Campus), confirm clinical credentials (Future Mind Life Centre), and approve draft Vision/Mission/About copy.
