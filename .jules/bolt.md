## 2024-03-24 - Optimizing Next.js Image Component Performance

**Learning:** When using `<Image fill />` without a `sizes` attribute, Next.js defaults to downloading full-viewport sized images (100vw), leading to huge bandwidth waste and slower Largest Contentful Paint (LCP) on smaller devices. Also, recalculating static data (like `Array.find` or `Array.filter` on constant arrays) inside components causes unnecessary O(n) recalculations on every render.

**Action:** Always provide an explicit `sizes` attribute on `<Image fill />` matching the expected responsive layout (e.g., `sizes="(max-width: 1024px) 100vw, 40vw"`). Hoist constant data filtering/finding to the module scope to avoid recalculations during component renders.
