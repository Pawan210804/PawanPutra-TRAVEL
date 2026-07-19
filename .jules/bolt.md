
## 2026-07-19 - Hoisting static computations in Next.js
**Learning:** Computing static data like `.find` or `.filter` on constant arrays inside component render bodies introduces unnecessary O(n) recalculations on every render.
**Action:** Always hoist static data computations outside of the component render cycle to improve performance and prevent re-render overhead.
