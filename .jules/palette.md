## 2026-08-20 - Explicit id mapping required for custom Label components
**Learning:** Custom Radix UI `<Label>` components in this codebase require explicitly passing the `htmlFor` attribute mapped to the target input's `id`. Otherwise, programmatic association for screen readers is broken and users relying on assistive technology cannot identify form fields.
**Action:** Always provide `htmlFor` and `id` pairs when creating form elements with custom UI components.
