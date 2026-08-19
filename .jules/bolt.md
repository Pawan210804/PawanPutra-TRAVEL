## 2024-05-14 - Next.js Image Component Sizes Attribute
**Learning:** When using Next.js `<Image fill />` components within responsive layouts, the browser downloads the unoptimized full-viewport image unless a `sizes` attribute is provided. This is a critical performance bottleneck for image-heavy pages.
**Action:** Always explicitly provide an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) to Next.js images using the `fill` prop to ensure proper scaling and optimized delivery.
