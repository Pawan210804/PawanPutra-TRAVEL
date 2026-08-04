## 2025-02-17 - Fix Accessibility on Inquiry Form Labels
**Learning:** Custom Radix UI `<Label>` components require explicit `htmlFor` attributes mapped to the target input's `id` to ensure proper programmatic association for screen readers. Omitting this breaks accessibility.
**Action:** Always ensure that `Label` components have an `htmlFor` attribute that matches the `id` of the corresponding `Input` or `Textarea` element.
