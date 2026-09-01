## 2024-09-01 - Explicit htmlFor and id mapping for Radix UI Labels
**Learning:** For accessibility in this codebase, custom Radix UI `<Label>` components explicitly need to pass the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always add `htmlFor` to `<Label>` and `id` to the associated form element (`<Input>`, `<Textarea>`, `<SelectTrigger>`, `<Button>`) when building forms.
