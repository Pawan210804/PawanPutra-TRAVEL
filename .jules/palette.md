## 2026-08-15 - Explicit Label Association with Radix UI
**Learning:** For accessibility in this codebase, ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always verify that every `<Label>` component has an `htmlFor` attribute that strictly matches the `id` of its corresponding input element.
