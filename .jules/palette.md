## 2026-08-31 - Radix UI Label Association Learning
**Learning:** In this codebase, custom Radix UI `<Label>` components require explicitly passing the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure that any `<Label>` element added or modified in forms has a corresponding `htmlFor` attribute matching its input field's `id`.
