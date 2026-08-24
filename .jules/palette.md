## 2025-03-02 - Radix UI Label Accessibility
**Learning:** In this codebase, custom Radix UI `<Label>` components do not automatically associate with inputs if the inputs lack an `id`. This breaks programmatic association for screen readers, meaning users navigating via assistive technology won't hear what the input is for.
**Action:** Always ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`.
