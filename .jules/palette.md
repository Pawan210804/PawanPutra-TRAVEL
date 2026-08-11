## 2024-05-15 - Missing `htmlFor` in Custom Radix UI `<Label>` components
**Learning:** For accessibility in this codebase, custom Radix UI `<Label>` components require explicitly passing the `htmlFor` attribute mapped to the target input`s `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure custom `<Label>` components have the `htmlFor` attribute set and associated with an input `id`.
