# ALIE — Earn The Look (Demo Storefront)

A Shoppers Stop–inspired luxury menswear demo storefront built for **ALIE EARN THE LOOK** (Amrut Nagar, Jogeshwari West, Mumbai).

> **Note:** Product prices shown in this demo are sample prices for client presentation. Business details, address, phone number, opening hours, popular times, and Google reviews are sourced from ALIE's Google Business Profile.

## Features

- **Editorial Hero Carousel** — Auto-rotating 3-slide campaign banner with keyboard arrow controls, pause/play toggle, fluid `clamp()` typography, and LCP preload.
- **Live Search & Category Navigation** — Instant search dropdown across Pathani suits, kurtas, Arbi thobes, oversized tees, and bespoke tailoring, plus active filter/search chips and scroll-spy navigation.
- **Product Catalog & Quick View** — 8 unique product cards with dedicated WebP studio imagery, always-visible mobile `Add`/`Sizes` actions, desktop hover/focus quick actions, wishlist persistence (`localStorage`), and accessible Quick View modal (`Escape` to close, scroll lock, focus restore).
- **WhatsApp Reservation Bag** — Slide-over cart drawer with quantity controls, **Undo** toast on removal/clear, in-store cash-only notice, and one-tap pre-filled **Reserve via WhatsApp** summary.
- **Verified Google Reviews & Store Info** — All 7 Google reviews (`5.0/5`), dynamically highlighted today's opening hours, peak-hour popular times bars, Google Maps directions, Instagram link (`@sayed_alihamza`), and collapsible Store Policies & FAQ.
- **Mobile-First UX** — Sticky bottom action bar (`Call`, `WhatsApp`, `Directions`, `Bag`) on mobile and tablet screens.
- **Optimized Performance** — All hero and product images served as compressed WebP (**~446 KB total**, down from 5.16 MB), lazy-loaded below the fold, paired with `Cormorant Garamond` + `Plus Jakarta Sans`.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

The production-ready static bundle is output to `dist/`.

## Store Details

- **Name:** ALIE EARN THE LOOK
- **Address:** Shop No. 7, Building No. 17, Nasheman CHS, Amrut Nagar, Jogeshwari West, Mumbai, Maharashtra 400102
- **Phone / WhatsApp:** +91 7900046467
- **Instagram:** [@sayed_alihamza](https://www.instagram.com/sayed_alihamza/)
- **Hours:** Mon–Thu & Sat 11 AM–10 PM · Fri 2 PM–10 PM · Sun 11:30 AM–10 PM
- **In-Store Payment:** Cash Payments Only
