## 2026-08-23 - Explicit htmlFor in Radix UI Labels
**Learning:** Custom Radix UI `<Label>` components in this app require explicitly passing the `htmlFor` attribute mapped to the target input's `id` to prevent breaking programmatic association for screen readers.
**Action:** Always ensure `htmlFor` is set on `<Label>` and matched with the corresponding input `id` when building forms.
