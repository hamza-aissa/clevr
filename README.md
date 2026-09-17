# Clevr — cinematic motion iteration

This branch explores a focused motion direction for Clevr while `main` remains the baseline.

## Direction

- Quiet black loading screen with centered copy and a subtle loading line.
- Video aperture expanding into a full-screen, scroll-responsive hero.
- Floating sticky navigation that compresses smoothly while scrolling.
- Media-led project scenes that grow into the viewport.
- One continuous, sticky “What we do” sequence with four scroll-blended chapters.
- Original Clevr quote sequence with progressive focus and line reveals.
- Inter for the interface and restrained display type; Apple Garamond Black Italic with EB Garamond fallback for selected emotional emphasis.

The interaction language is informed by the approved references without reproducing their layouts, copy, or assets.

## Preview

Run `python3 -m http.server 4174 --bind 127.0.0.1` and open `http://127.0.0.1:4174`.

## Assets

- `content/*.png` are recovered Clevr project stills.
- The hero uses temporary remote Pexels footage already present in the baseline; replace it with final Clevr film before launch.

## Accessibility

Reduced-motion preferences skip the loader, resolve scroll scenes to stable states, and pause the hero video. The motion toggle provides an additional manual pause.
