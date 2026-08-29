## 2024-05-15 - Missing htmlFor in Radix UI Labels
**Learning:** In this codebase, custom Radix UI `<Label>` components do not automatically associate with their corresponding `<Input>` or `<Textarea>` elements unless the `htmlFor` attribute is explicitly provided on the `<Label>` and matched to the `id` of the input. Without this, programmatic association for screen readers is broken.
**Action:** Always explicitly pass `htmlFor` to `<Label>` components and ensure the target input has a matching `id` attribute to maintain keyboard and screen reader accessibility.
