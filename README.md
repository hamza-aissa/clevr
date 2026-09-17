# Clevr — cinematic motion iteration

This branch explores a focused motion direction for Clevr while `main` remains the baseline.

## Direction

- Quiet black loading screen with centered copy and a subtle loading line.
- Video aperture expanding into a full-screen, scroll-responsive hero.
- Floating sticky navigation that compresses smoothly while scrolling.
- Straight, high-contrast partner tickers using the three current Clevr client names.
- Synchronized selected-work composition: the sticky media changes as each editorial project row becomes active.
- Paper Tiger-inspired “What we do” sequence built from consecutive full-viewport sticky panels.
- Original Clevr quote sequence with progressive focus and line reveals.
- Inter for the interface and restrained display type; Apple Garamond Black Italic with EB Garamond fallback for selected emotional emphasis.
- Shared 1.4-second page transition: the current page lifts and scales back while the destination rises from below.

## Pages

- `index.html`: homepage
- `work.html`: complete project index
- `about.html`: agency story, team model, and philosophy
- `actualites.html`: Clevr editorial notes
- `project-porto.html`, `project-scandinave.html`, `project-idium.html`: project details

The interaction language is informed by the approved references without reproducing their code, copy, or assets. Case studies use a sticky editorial summary beside a long visual rail; all content and styling remain Clevr-specific.

## Preview

Run `python3 -m http.server 4174 --bind 127.0.0.1` and open `http://127.0.0.1:4174`.

## Assets

- `content/*.png` are recovered Clevr project stills.
- The hero uses temporary remote Pexels footage already present in the baseline; replace it with final Clevr film before launch.
- Editorial and service atmosphere photography is loaded from [Unsplash](https://unsplash.com/) using the photo IDs embedded in the HTML. These are real temporary media references, not generated illustrations; replace the team atmosphere image with Clevr's own team portrait when available.

## Accessibility

Reduced-motion preferences skip the loader, resolve scroll scenes to stable states, and pause the hero video. The motion toggle provides an additional manual pause.
