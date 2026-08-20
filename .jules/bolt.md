## 2024-08-20 - PlaceHolderImages Re-rendering Bottleneck
**Learning:** In `src/app/page.tsx` and `src/components/gallery.tsx`, constant array computations like `.find` and `.filter` on `PlaceHolderImages` are performed directly inside React component rendering functions. This leads to unnecessary O(n) recalculations on every render for data that is effectively static during the component lifecycle.
**Action:** Hoist static data lookups outside of component render functions or memoize them to prevent performance degradation on every state change or re-render.
