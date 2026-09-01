## 2026-09-01 - Next.js Image sizes in layouts
**Learning:** When using Next.js `<Image fill />` components within responsive layouts, missing `sizes` attributes cause the browser to download unoptimized, full-viewport images, impacting performance.
**Action:** Always provide an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) to ensure proper image scaling and prevent downloading oversized images.
