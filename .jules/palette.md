## 2026-09-04 - Screen Reader Support for Radix UI Labels
**Learning:** In this codebase, custom Radix UI `<Label>` components require explicit `htmlFor` attributes mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure that custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`.
