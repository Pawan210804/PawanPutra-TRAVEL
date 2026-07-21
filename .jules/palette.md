
## 2026-07-21 - Explicit Form Label Association
**Learning:** For accessibility in this codebase, ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always verify that `<Label htmlFor="id">` has a matching `<Input id="id">`.
