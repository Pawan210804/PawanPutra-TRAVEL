## 2024-08-14 - Missing sizes attribute on Next.js Image
**Learning:** When using Next.js `<Image fill />` components within responsive layouts, always provide an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) to ensure proper image scaling and prevent downloading unoptimized, full-viewport images.
**Action:** Add `sizes` attribute to `<Image fill />` usages in `src/components/gallery.tsx` and `src/components/vehicle-card.tsx`.
