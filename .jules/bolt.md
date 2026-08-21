## 2024-03-24 - Frontend Performance Optimizations

**Learning:** When using Next.js `<Image fill />` components without specifying `sizes`, unoptimized, full-viewport images are downloaded, leading to unnecessary bandwidth consumption and slower perceived load times. In React components, performing array iterations like `.find` or `.filter` on static, constant data during every render creates O(n) recalculations, leading to potential performance bottlenecks as the application grows.

**Action:** Always provide an explicit `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 33vw"`) to Next.js `<Image fill />` elements to instruct the browser on optimal image scaling. Ensure that any purely static data transformations are hoisted outside the React component function body to prevent redundant calculations during the render cycle.
