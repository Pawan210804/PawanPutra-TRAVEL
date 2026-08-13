## 2024-08-13 - Hoisted static data computations in React components

**Learning:** Static arrays that do not rely on React components should not be computed inside of the React component to prevent O(n) recalculations on each render.

**Action:** Look out for `.find` and `.filter` operations that do not have state dependencies being called on static data inside a component's render cycle, and consider hoisting them.
