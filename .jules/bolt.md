## 2024-09-04 - Next.js Image Optimization & Static Data Hoisting
**Learning:** Next.js `<Image fill />` components missing `sizes` attributes cause unoptimized, full-viewport image downloads, severely impacting load times and bandwidth. Additionally, keeping static array computations (like `.find` or `.filter`) inside the component body causes unnecessary O(n) recalculations on every re-render.
**Action:** Always provide an appropriate `sizes` attribute when using Next.js `<Image fill />` for responsive scaling. Hoist static data computations outside of the component render cycle.
