# 302.digital

Source of [www.302.digital](https://www.302.digital) — the website of 302 digital.
Static pages served by Cloudflare Workers static assets (`wrangler deploy`).
No build step, no external assets.

Everything served lives in `public/`:

- `index.html` — main page
- `blog/` — blog: `index.html` is the list, each post is a folder with its own `index.html`
- `style.css`, `site.js` — shared styles and the language / theme switch

Texts are in Azerbaijani, English and Russian, side by side in the markup
(`.az`, `.en`, `.ru`).
