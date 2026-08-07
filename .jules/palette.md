## 2026-08-07 - Add htmlFor to Radix UI Label
**Learning:** For accessibility in this codebase, ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always verify that every custom `<Label>` usage has an `htmlFor` prop that precisely matches the `id` of the input, select, or textarea it is describing.
