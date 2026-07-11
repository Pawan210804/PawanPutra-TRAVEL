## 2024-05-15 - Code splitting in Home Page
**Learning:** Found an opportunity to improve the initial load time of the main page by lazy loading heavy components.
**Action:** Used `next/dynamic` to dynamically import `FleetShowcase`, `BookingSystem`, `Gallery`, `AITravelPlanner`, and `InquiryForm` in `src/app/page.tsx` since they are large sections below the fold. This reduces the initial JavaScript payload.
