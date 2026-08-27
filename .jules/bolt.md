## 2024-03-20 - Missing sizes attribute on Next.js Images
**Learning:** Next.js `<Image fill />` components without a `sizes` attribute download unoptimized, full-viewport images, causing performance issues on responsive layouts.
**Action:** When using Next.js `<Image fill />` components within responsive layouts, always provide an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`).
