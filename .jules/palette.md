## 2026-09-03 - Radix UI Label Accessibility
**Learning:** Custom Radix UI `<Label>` components must explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure `<Label>` components include `htmlFor` and target inputs have matching `id` attributes when building forms.
