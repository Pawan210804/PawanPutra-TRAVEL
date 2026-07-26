## 2025-07-26 - Custom Radix UI Label Accessibility
**Learning:** The custom Radix UI `<Label>` components in this app require explicitly passing the `htmlFor` attribute mapped to the target input's `id`. Without this explicit mapping, programmatic association for screen readers is broken.
**Action:** Always verify that `<Label>` components have an `htmlFor` attribute that matches the `id` of the associated form input.
