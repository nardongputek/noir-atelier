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

The scroll-linked effects use CSS `animation-timeline`. They work in Chrome and Edge. These are:

- the shards flying apart
- text sliding in
- the bottle settling
- the shelf turning

In Safari and Firefox the page still works and the content shows, just without those scroll effects. The intro animations, collection showcase and spray work everywhere.
