# E-THEAP Studio — Full-Control Digital Invitation Platform (អុី ធៀប)

A self-hosted, **100% Full-Control** bilingual (Khmer & English) Digital Theap platform inspired by `e-theap.com/en`, built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Key Features

- **Bilingual Landing & Template Showcase (`/`)**:
  - Khmer (`ខ្មែរ`) & English (`EN`) instant language switcher
  - Hero template slideshow with 3-phone ceremonial mockup preview
  - All 7 Cambodian event categories (Wedding, Engagement, Merit / បុណ្យចម្រើនព្រះជន្ម និងបច្ច័យបួន, House-Warming, Wrist Tying, Birthday, Grand Opening)
  - 100% unlocked templates with instant Live Preview & customization
- **Interactive Live Digital Theap Card (`/invite/[slug]`)**:
  - Mobile-first `9:16` ceremonial card frame with Khmer *Kbach* & Lotus motifs
  - Personalized guest name cover banner (`?g=QR_TOKEN` or `?guest=Name`) & animated `Open Invitation` button
  - Built-in ambient ceremonial chimes (Web Audio API) + custom audio URL support + auto-scroll
  - Live countdown timer, parents' names, ceremony schedule timeline, photo gallery lightbox, Google Maps directions
  - Online RSVP form, Personal Entrance QR Pass, Digital Gift / KHQR Box, and Guest Wishes Wall
- **Full-Control Admin Studio (`/admin`)**:
  - **Card Builder** with real-time side-by-side mobile preview
  - **Guest Management** with single add, bulk line import, personalized Telegram/copy links, and CSV export
  - **QR Entrance Check-In** verification & instant check-in log
  - **Gifts Ledger (`ចំណងដៃ`)** supporting dual currency (`$ USD` and `៛ KHR`) + CSV export
  - **Wishes Moderation & Global Site Settings** (brand name, contact info, optional Admin PIN)
  - Local persistent JSON database stored in `data/db.json` (auto-seeded on first run)

## Getting Started

```bash
npm install
npm run dev
```

Then open:
- **Public Showcase:** `http://localhost:3000`
- **Live Wedding Demo:** `http://localhost:3000/invite/piseth-channary-wedding?g=THEAP-PC-VIP01`
- **Full-Control Admin Studio:** `http://localhost:3000/admin`
