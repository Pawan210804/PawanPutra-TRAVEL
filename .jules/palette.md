## 2026-09-05 - Add explicit htmlFor to Radix UI Label
**Learning:** For accessibility in this codebase, custom Radix UI `<Label>` components must explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** When creating forms, ensure every `<Label>` includes `htmlFor` matching the `id` of its respective `<Input>` or `<Textarea>`.
