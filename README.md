# Mishri Events & Decor

The website is a single static page. Serve this folder with `python -m http.server 8000` and open `http://localhost:8000/`. GitHub Pages can publish the repository root without a build step. The old Services and Portfolio URLs forward visitors to the corresponding sections, including bookmarked service and contact links.

## Inquiries

Set the verified contact details in `assets/config.js`. The inquiry form appears when a form endpoint or email is configured. The endpoint must accept a JSON POST and return a successful HTTP status only after accepting the inquiry. With email alone, the form opens a draft in the visitor's email app. WhatsApp and Instagram links appear when configured. Keep credentials out of client-side files and test actual delivery before announcing the inquiry form.

## Image assets

The hero and eight gallery photos are AI-generated visual concepts. The gallery labels them as inspiration. WebP files live under `assets/`. The site brand mark is `assets/mark.svg`.
