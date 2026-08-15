## 2026-08-15 - Responsive Image Loading
**Learning:** When using Next.js `<Image fill />` components within responsive grid layouts, omitting the `sizes` attribute causes the browser to download full-viewport unoptimized images regardless of screen size, causing huge performance impacts on mobile.
**Action:** Always explicitly define a `sizes` attribute on `<Image fill />` that accurately maps to the responsive CSS breakpoints of the parent container to prevent massive unoptimized image downloads.
