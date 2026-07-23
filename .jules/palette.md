## 2026-07-23 - Fix Radix UI Label Accessibility
**Learning:** Radix UI `<Label>` components in this codebase require explicitly passing the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure `<Label>` components have a matching `htmlFor` attribute that corresponds to the target input's `id` when building forms or interactive UI.
