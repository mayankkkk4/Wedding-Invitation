# Indian Wedding Invitation Website

A premium, responsive, bilingual (**English & Hindi**) traditional Indian wedding invitation built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Traditional Aesthetic**: Warm cream, ivory, beige, muted antique gold, and soft pastel accents with hand-crafted SVG floral corner ornaments, Ganesh emblem, and ornamental dividers.
- **Six Seamless Sections**:
  1. **Welcome / Opening Screen**: Full-screen invitation cover with `॥ श्री गणेशाय नमः ॥`, couple names, wedding date, and animated **Open Invitation** reveal.
  2. **Main Wedding Homepage**: Full-screen editorial wedding hero with scroll indicator.
  3. **Live Wedding Countdown**: Real-time countdown (Days, Hours, Minutes, Seconds) that updates every second and shows a celebratory message after the wedding date passes.
  4. **Traditional Wedding Invitation Card**: Printed-stationery appearance with Ganesh Vandana, parents' names, ceremony schedule, floral borders, and a working **Download Invitation PDF** button (supports both English & Hindi Devanagari fonts).
  5. **Wedding Location**: Venue name, full address, embedded Google Map, and working **Get Directions** link.
  6. **Thank You Section**: Graceful closing section with couple names and wedding date.
- **Global Wedding Photo Background Slideshow**: Crossfading full-bleed wedding photographs across every section with subtle Ken Burns drift and readability overlays.
- **Bilingual Support (English & Hindi only)**: Instant language switching with no page reload.
- **Zero Background Music**: Clean, respectful invitation experience with no audio or music controls.

## Easy Customization

### 1. Edit Wedding Details
Open [`src/config/weddingConfig.ts`](src/config/weddingConfig.ts) to customize everything in one place:
- Groom & bride names (English & Hindi)
- Parents' & grandparents' names
- Wedding date & time (`weddingDateISO` powers the live countdown)
- Ceremony schedule
- Venue name, address, Google Maps embed URL, and directions link
- Section background photos & slideshow interval
- All invitation text in English & Hindi

### 2. Replace Wedding Photographs
Replace the files inside `public/images/` using the exact same filenames:

```
public/
  images/
    couple-1.jpg
    couple-2.jpg
    couple-3.jpg
    couple-4.jpg
    venue.jpg
    invitation-bg.jpg
```

## Development & Build

```bash
npm install
npm run dev
npm run build
```

On Windows PowerShell where script execution policy restricts `npm.ps1`, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```
