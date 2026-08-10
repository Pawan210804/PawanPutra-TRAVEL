## 2024-08-10 - Label-Input Association Pattern
**Learning:** For accessibility in this codebase, ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always verify that `<Label>` elements have an `htmlFor` prop and the corresponding `<Input>` has an `id` prop when reviewing form components.
