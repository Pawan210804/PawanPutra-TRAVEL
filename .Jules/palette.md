## 2024-05-16 - Custom Label components require htmlFor
**Learning:** In this codebase, the custom Radix UI `<Label>` component requires explicit `htmlFor` attributes mapped to the target input`s `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure that `<Label>` components have the `htmlFor` attribute set and pointing to the correct input `id` to ensure accessibility.
