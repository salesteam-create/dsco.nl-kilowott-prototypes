# WOW Week in Alkmaar: landing page prototype

Static landing page for Dutch Seating Company's WOW Week, built from the design brief.
Open `index.html` through any static server (for example `python3 -m http.server` in this folder).

Stack: plain HTML/CSS/JS, GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13 (vendored in `assets/js`, no build step).
Fonts: Instrument Serif + Manrope (Google Fonts).

## Scroll journey
1. Loader: WOW letter reveal, curtain lifts into the hero
2. Hero: headline, theme line, dates, hours, location and both CTAs above the fold
3. Theme: "In real life, everything is more beautiful" lights up word by word, fabric swatches drift in parallax
4. Introduction (01) with masked image reveals
5. Style makers (02): Chris Kulhan & Walter Wuis
6. Programme (03): nine experiences in a pinned horizontal gallery (vertical stack on mobile)
7. Casablanca Kelim spotlight: image window opens to full bleed, WOW prices noted subtly
8. Materials marquee (speeds up with scroll)
9. Art exhibition (04): framed gallery, Walter's quote, then paintings switch on the wall above a Casablanca sofa as you scroll
10. Visit (05): facts, directions, contact, map, share links, footer
Sticky "Plan your visit" in the header (desktop) and a bottom dock (mobile). Reduced-motion users get a static page.

## Image sources
- dsco.nl: all furniture, fabric, rug, showroom, owner and workshop imagery
- Yura Harutyunyan's own site: the six paintings (titles and years as listed there)
- Unsplash: `taste.webp` and `wine.webp` are stand-ins; dsco.nl has no food or wine photography

## To confirm with the client
- Weekday/date mismatch in the brief: 27 December and 3 January cannot be a Friday and a Sunday in the same season. The page uses the brief's wording exactly
- Final target of the primary CTA (currently: scroll to Visit section; the Visit CTA opens Google Maps directions to Luttik Oudorp 90)
- Booking/RSVP for moodboard workshops (labelled placeholder in the Visit section)
- Real photos of Anje Ubbens' rugs (current image is a DSCO tufted rug detail), food and wine, and the paintings hung in the showroom
- Approved paintings and caption details for the exhibition
