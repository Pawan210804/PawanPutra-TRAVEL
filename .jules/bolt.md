## 2026-07-16 - [Initial Exploration]
**Learning:** The BookingSystem component runs a timeout on every calculate fare click without debouncing, and AITravelPlanner makes AI calls.
**Action:** Add debouncing or memoization.
## 2026-07-16 - [next/image sizes prop]
**Learning:** Using `fill` in `next/image` without a `sizes` prop causes Next.js to assume the image takes up the full viewport (100vw), leading to unnecessarily large image downloads for grid items or smaller components.
**Action:** Always provide an accurate `sizes` prop when using `fill` in `next/image` to ensure the browser downloads the appropriate image size, reducing bandwidth and improving load times.
