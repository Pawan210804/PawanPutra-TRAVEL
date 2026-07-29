## 2024-10-25 - Explicit htmlFor mapping for Radix UI Labels
**Learning:** In this codebase, custom Radix UI `<Label>` components need explicit `htmlFor` attributes mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure that when adding `<Label>` components alongside inputs (`<Input>`, `<Textarea>`), I provide matching `id` attributes on the input and `htmlFor` attributes on the label to guarantee accessibility.
