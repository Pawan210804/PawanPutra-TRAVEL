## 2024-05-17 - Next.js Image Component sizes attribute
**Learning:** By default, if a `sizes` attribute is not explicitly provided on a Next.js `<Image fill />` component, it may cause the browser to download a full-viewport sized unoptimized image, which can significantly hurt mobile performance.
**Action:** Always provide appropriate `sizes` attributes (e.g. `sizes="(max-width: 768px) 100vw, 33vw"`) to `<Image fill />` components so the browser can download correctly sized and optimized image files based on screen size.
