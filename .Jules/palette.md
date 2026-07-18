## 2025-02-18 - Missing htmlFor on Radix UI Labels
**Learning:** Custom Radix UI `<Label>` components in this codebase frequently omit the `htmlFor` attribute. Without it, programmatic association with the target input's `id` is broken for screen readers.
**Action:** When working with forms or adding new inputs, always explicitly ensure the `<Label>` component receives an `htmlFor` prop that strictly matches the corresponding input's `id`.
