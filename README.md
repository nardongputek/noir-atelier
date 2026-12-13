# Noir Atelier — perfume landing page

Plain HTML, CSS and JavaScript. No build step and no frameworks.

## Open it

1. Open this folder in VS Code (**File → Open Folder…**).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

You can also double-click `index.html`, but a local server is recommended.

## Files

```
index.html        page structure (all sections)
css/styles.css    all styles + animations (keyframes at the bottom)
js/main.js        shards, collection showcase, shelf, bag counter, spray
assets/images/    your bottle photos
```

## Where to edit

| What | Where |
|---|---|
| Text, headings, prices (`₱3,950` etc.), brand story | `index.html` |
| Colors and fonts | `:root` at the top of `css/styles.css` |
| Medallions on "The Shelf" | `SHELF` list at the top of `js/main.js` |
| Showcase background tints | `SHOWCASE_BG` in `js/main.js` |
| Spray position / timing | `NOZZLE_X`, `NOZZLE_Y`, `PERIOD`, `PUFF` in `initSpray()` |

## Browser support

Works in Chrome, Edge, Safari (including iPhone) and Firefox.

The scroll-linked effects (shards flying apart, text sliding in, the bottle settling, the shelf turning) use CSS `animation-timeline`. Browsers that don't have it get the same effects from `initScrollFallback()` in `js/main.js`.
