# Clevr — second design iteration

Paper Tiger-inspired dark editorial direction, rebuilt after the original Portfolio-Page folder was deleted.

## Preview

Run `python3 -m http.server 4174 --bind 127.0.0.1` from this directory.

## Content and assets

- `content/*.png`: recovered stills extracted from the original Porto, Le Scandinave and Idium films.
- Original client videos were deleted; project overlays currently present still images.
- Hero video: temporary Pexels footage, https://www.pexels.com/video/a-female-barista-grounding-coffee-beans-on-a-machine-4794515/ . This is stock footage, not Clevr client work. Remotely streamed; network required.
- Client strip uses typeset names, not official logo files.
- Fonts: Anton and DM Sans via Google Fonts.
- `recovered-v1/`: recovered temporary source from the first iteration; original media dependencies are missing.

## Motion

Native scroll with requestAnimationFrame updates: hero image-stack rotation, background scale, word emphasis and project-card fan. Pointer/keyboard project overlays use native dialog. Reduced-motion and pause controls disable the continuous scroll effects. Mobile simplifies the layout.

No deployment or Git push performed.
