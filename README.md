# Anti — Luxury Perfume Landing Page

A full React + TypeScript recreation of the "Anti" perfume homepage design (Tailwind CSS v4 + Vite).

## Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
```

## Structure

```
src/
  components/
    Navbar.tsx           sticky nav with mobile menu
    Hero.tsx             "Elegance in Bloom" hero + feature strip
    About.tsx            About Anti + image collage
    Collection.tsx       "Our Collection" product grid
    CTABanner.tsx         "Scent of Elegance" banner
    LuxuryBanner.tsx     "Luxury in Every Drop" + trust badges
    BestSellers.tsx      Best sellers list
    ArtBanner.tsx         "The Art of Fine Perfumery" banner
    Testimonial.tsx      Customer review
    TrustStrip.tsx       Shipping / payment / returns strip
    Newsletter.tsx       Email signup (working form state)
    Footer.tsx
    PerfumeBottle.tsx    Signature illustrated bottle (recolorable SVG)
    AtmospherePanel.tsx  Gradient stand-in for lifestyle photography
    Petal.tsx            Decorative petal accent
  data/products.ts       Product catalog (name, price, rating, colors)
```

## Premium enhancements (v2)

- **Motion system (framer-motion):** scroll-triggered reveals, staggered grids, a
  hero parallax (petals + bottle move at different scroll speeds), floating/breathing
  bottle animations, and a page-load logo intro.
- **Interactions:** custom cursor that expands over links/buttons, magnetic buttons
  (`Magnetic.tsx`) that pull toward the pointer, 3D tilt product cards (`TiltCard.tsx`)
  with a "Quick View" hover reveal, a scroll-progress bar, and a sticky navbar that
  shrinks/blurs on scroll with a live active-section underline.
- **Texture:** a fixed film-grain overlay (`GrainOverlay.tsx`) and animated gradient-mesh
  panels (`AtmospherePanel.tsx`) replace flat gradients for a less "AI template" surface.
- **Premium palette:** deeper jewel-tone wine, a true near-black `noir` for
  high-contrast sections, and a gold gradient text treatment (`.text-gradient-gold`)
  — see `src/index.css`.
- **Responsiveness:** custom cursor/grain auto-disable on touch devices; every
  animated element respects `prefers-reduced-motion`; grids re-flow at `sm`/`lg`.

## Note on imagery

The original mockup uses studio photography, which isn't something I can source or
fabricate. Every "photo" slot in this build is instead an intentional illustrated
stand-in — a recolorable `PerfumeBottle` SVG for products, and soft painterly
gradient panels (`AtmospherePanel`) for lifestyle shots — so the page still feels
designed rather than broken, and reads as one coherent visual identity.

**To use real photography:** drop your images into `src/assets/`, then swap the
`<PerfumeBottle .../>` or `<AtmospherePanel ...>` calls for `<img src={...} className="h-full w-full object-cover" />`
in the relevant component. The layout, spacing, and rounded corners are already sized for it.

## Design tokens

Colors and fonts live in `src/index.css` under the `@theme` block — change
`--color-rose-deep`, `--color-wine`, etc. there to retheme the whole site.
