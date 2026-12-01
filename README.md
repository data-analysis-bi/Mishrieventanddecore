# Mishri Event & Decor
Static three-page website. Open index.html or serve with `python -m http.server 8000`.

## Publish
Cloudflare Pages: upload the extracted folder contents using Direct Upload, or connect a Git repository with no build command and root output directory. Hostinger: upload contents into public_html. Keep assets next to HTML. Configure custom domain and HTTPS through your host.

## Before going live
Edit assets/config.js with verified Instagram URL, WhatsApp international number, email and a form endpoint accepting JSON POST and returning a successful HTTP status only on accepted submissions (e.g. a configured form service). Never put secret API keys in client JS. Test actual delivery, spam protection and privacy consent. No submission is sent by default. The QR is supplied artwork, not verified scannable. Replace concept-board crops with original event photos of at least 1600px for hero and 800px for gallery; they are deliberately labeled inspiration. Replace testimonial placeholder only with authorized real reviews. Add verified business details, privacy notice, domain-specific canonical URLs, sitemap and social preview metadata. Instagram tiles are static previews, not live feed. Map is a service-region link, not a physical office. No invented reviews or performance statistics.

## Design and conversion
Home > services > portfolio/contact. Sticky navigation, repeated consultation CTA, service-specific preselection, responsive gallery filters, native dialog lightbox, FAQ details, reduced-motion support and keyboard focus. Maroon #7A1025, gold #D4AF37, ivory #FFF8F2, champagne #F8E9DD, charcoal #1B1B1B. Playfair Display and Poppins with local fallback. Hero imagery should be wide, service imagery landscape, portfolio mixed aspect. Local SEO copy and distinct page titles included. No formal accessibility audit or browser/device testing performed. Animated reveal included; numerical business counters omitted until verified figures exist.
