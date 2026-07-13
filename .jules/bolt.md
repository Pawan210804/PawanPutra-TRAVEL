## 2024-07-13 - Next.js Image sizes attribute
**Learning:** Next.js `<Image fill />` components default to `sizes="100vw"`. In grid layouts or components not spanning the full viewport, this causes the browser to download unnecessarily large image files, wasting bandwidth and negatively impacting the Largest Contentful Paint (LCP) metric.
**Action:** Always provide an explicit `sizes` attribute for `<Image fill />` that accurately reflects the image's rendered dimensions at different breakpoints (e.g., `sizes="(max-width: 768px) 100vw, 33vw"` for a 3-column grid on desktop).
