## 2024-05-24 - Initial setup
**Learning:** Started looking into NextJS performance optimizations.
**Action:** Profile component renders and state usage.
## 2024-05-24 - Image Component Optimization
**Learning:** Next.js `<Image />` components with `fill` in responsive layouts (like grids) can cause performance bottlenecks if missing a `sizes` attribute because they will download unoptimized, full-viewport images for every item.
**Action:** Always provide an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) to Next.js `<Image fill />` components to ensure proper scaling and prevent excessive network payloads.
