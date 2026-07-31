## 2024-05-14 - Fix Radix UI Label Accessibility
**Learning:** In this codebase, the custom Radix UI `<Label>` component requires explicit `htmlFor` props mapped to input `id` attributes. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure `htmlFor` and `id` are paired when using `<Label>` components to maintain accessibility.
