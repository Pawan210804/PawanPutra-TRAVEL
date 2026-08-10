## 2024-08-10 - Next.js Image Component & Array Filter Render Hoisting

**Learning:** When using `<Image fill />` components within responsive layouts in Next.js, omitting the `sizes` attribute causes the browser to download full-viewport unoptimized images. Additionally, performing static data computations like `.find` or `.filter` on constant arrays within the component render cycle causes unnecessary O(n) recalculations on every render.
**Action:** Always provide an appropriate `sizes` attribute for Next.js `<Image fill />` components to ensure proper image scaling. Hoist static data computations outside of the React component body so they execute only once during module initialization.
