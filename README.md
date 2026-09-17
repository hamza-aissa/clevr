# Clevr — cinematic iteration

This branch explores a focused motion direction for Clevr while `main` remains the baseline.

## Direction

- Video-led hero with masked typography and scroll-linked growth.
- Floating, sticky capsule navigation.
- Sticky “What we do” sequence with four editorial chapters.
- Original Clevr quote sequence with cinematic line reveals.
- Short opening message and restrained scene transitions.
- Inter Black for display and logo typography; Apple Garamond Black Italic with EB Garamond fallback for secondary editorial copy.

The interaction language is informed by the approved references without reproducing their layouts, copy, or assets.

## Preview

Run `python3 -m http.server 4174 --bind 127.0.0.1` and open `http://127.0.0.1:4174`.

## Assets

- `content/*.png` are recovered Clevr project stills.
- The hero uses temporary remote Pexels footage already present in the baseline; replace it with final Clevr film before launch.

## Accessibility

Reduced-motion preferences skip the loader, disable scroll transforms, and pause the hero video. The motion toggle provides an additional manual pause.
