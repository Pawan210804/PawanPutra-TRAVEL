## 2026-08-23 - Optimizing Next.js Images in Responsive Layouts
**Learning:** In this codebase's responsive layouts, using Next.js `<Image fill />` without a `sizes` attribute causes the browser to download full-viewport unoptimized images, significantly degrading load times and wasting bandwidth.
**Action:** Always provide an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) to Next.js `Image` components using `fill` to ensure the server correctly delivers appropriately scaled images.
