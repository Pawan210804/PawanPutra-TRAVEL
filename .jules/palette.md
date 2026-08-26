## 2024-08-26 - Fix Custom Radix UI `<Label>` Accessibility
**Learning:** For accessibility in this codebase, ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure `htmlFor` on `<Label>` and `id` on inputs match for proper programmatic association when using Radix UI components.
