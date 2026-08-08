## 2025-08-08 - Explicit htmlFor in Radix UI Labels
**Learning:** Custom Radix UI `<Label>` components in this codebase require explicit `htmlFor` attributes mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always verify that every `<Label>` element explicitly includes the `htmlFor` attribute targeting its associated input's `id`.
