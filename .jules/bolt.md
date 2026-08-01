## 2024-08-01 - Missing sizes on Next.js responsive fill Images
**Learning:** Using Next.js `<Image fill />` components within responsive layouts without an appropriate `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) causes the browser to download full-viewport unoptimized images, significantly increasing bandwidth and load times.
**Action:** When adding responsive `<Image fill />` components, always add a `sizes` attribute that matches the CSS layout constraints to ensure proper image scaling.
