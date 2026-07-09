## 2026-07-09 - [Next.js Image Optimization]
**Learning:** By default, Next.js `Image` tags with `fill={true}` assume a 100vw width, leading to massive unnecessary image downloads on large screens when used in smaller containers (like grids or lists). Always provide responsive `sizes` props corresponding to actual UI layout constraints to prevent loading inappropriately large assets.
**Action:** Remember to use the `sizes` prop when utilizing Next.js `Image` with `fill` property in CSS grid or constrained containers.
