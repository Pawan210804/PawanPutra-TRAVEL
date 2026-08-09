## 2026-08-09 - Proper association of Radix UI labels with input fields
**Learning:** Custom Radix UI `<Label>` components in this app's forms often lack `htmlFor` attributes, which breaks programmatic association with input fields for screen readers.
**Action:** When adding or reviewing forms with `<Label>` components, ensure they explicitly pass the `htmlFor` attribute mapped to the target input's `id`.
