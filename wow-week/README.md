# WOW Week in Alkmaar: landing page prototype

Static landing page for Dutch Seating Company's WOW Week, built from the design brief.
Open `index.html` through any static server (for example `python3 -m http.server` in this folder).

Stack: plain HTML/CSS/JS, GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13 (vendored in `assets/js`, no build step).
Font: Google Sans Flex (Google Fonts, variable: weight, width, optical size and slant axes).

## Scroll journey (the brief's six sections)
1. Hero: loader into the hero; headline, theme line, dates, hours, location and both CTAs above the fold
2. Introduction (01): pinned editorial image sequence; the active image sits large, the previous one shrinks to a thumbnail, the next waits beside the caption (stacked layout below 1200x700)
3. Meet the style makers (02): Chris Kulhan & Walter Wuis
4. What to experience (03): nine experiences in a pinned horizontal gallery (vertical stack on mobile)
5. Art exhibition (04): walk-through 3D gallery of six paintings ending inside the last one, Walter's quote, link to the artist, and the paintings switching on the wall above a Casablanca sofa (interior context)
6. Visit information (05): "Visit the WOW Week" in giant type with DSCO furniture floating around it, then the invitation card with dates, hours, location, hosts, directions, contact, map and share links
Footer: compact sign-off with a pointer trail of DSCO fabrics, paintings and furniture and a WOW wordmark.
Sticky "Plan your visit" in the header (desktop) and a bottom dock (mobile). Reduced-motion and no-JS visitors get static layouts.

## Image sources
- dsco.nl: all furniture, fabric, rug, showroom, owner and workshop imagery, the swatch cards and the furniture cutouts (backgrounds removed for the Visit opener)
- Yura Harutyunyan's own site: the six paintings (titles and years as listed there)
- Unsplash: `taste.webp` and `wine.webp` are stand-ins; dsco.nl has no food or wine photography

## To confirm with the client
- Weekday/date mismatch in the brief: 27 December and 3 January cannot be a Friday and a Sunday in the same season. The page uses the brief's wording exactly
- Final target of the primary CTA (currently: scroll to Visit section; the Visit CTA opens Google Maps directions to Luttik Oudorp 90)
- Booking/RSVP for moodboard workshops (labelled placeholder in the Visit section)
- Real photos of Anje Ubbens' rugs (current image is a DSCO tufted rug detail), food and wine, and the paintings hung in the showroom
- Approved paintings and caption details for the exhibition
