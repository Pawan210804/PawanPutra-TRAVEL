## 2024-05-18 - Next.js Image Sizes Optimization
**Learning:** Missing `sizes` attributes on Next.js `<Image fill />` components causes the browser to download full-viewport unoptimized images, significantly degrading load performance.
**Action:** Always provide an appropriate `sizes` attribute when using `<Image fill />` to ensure correct image scaling across different viewports.
