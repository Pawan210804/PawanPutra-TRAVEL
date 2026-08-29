## 2024-08-29 - Hoist Static Data Computations in React
**Learning:** In Next.js/React applications, when static array methods like `.find()` or `.filter()` are used inside a component's render function on constant data (like `PlaceHolderImages`), they perform unnecessary O(n) recalculations on every single re-render. This introduces CPU overhead that scales linearly with the array size.
**Action:** Always hoist static data computations outside of the component render cycle if the input data doesn't depend on component props or state, so the calculation only happens once at module load time.
