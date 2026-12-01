# Manthan & Asha — Wedding Invitation (React + Tailwind CSS)

Converted from the static Framer HTML/CSS export into a modular React.js + Tailwind CSS v4 (Vite) application.

## Structure

- `src/App.jsx` — Responsive invitation scaling wrapper and main page layout
- `src/data/weddingData.js` — Couple, family, events, venues, and countdown configuration
- `src/components/HeroSection.jsx` — Animated temple sky, sun, mountain, clouds, birds, waving flag, hanging bells, couple title, and invitation details
- `src/components/TimelineSection.jsx` — Event cards grid with peacock & pillar ornaments
- `src/components/MeetAndGallerySection.jsx` — Scroll-revealed couple story, infinite photo marquee, and venue arch photo
- `src/components/LocationMap.jsx` — Interactive Leaflet map with venue switcher and Google Maps / copy-address actions
- `src/components/RsvpForm.jsx` — Multi-event RSVP form with WhatsApp integration
- `src/components/CountdownSection.jsx` — Live countdown timer over the elephant motif backdrop
- `src/components/MusicButton.jsx` — Floating background music toggle
- `src/assets/` — Extracted WebP, PNG, and JPG image assets

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
