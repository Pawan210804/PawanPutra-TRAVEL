## 2026-08-25 - Missing ARIA Label Mappings in Radix UI
**Learning:** Found a pattern where custom Radix UI `<Label>` components are missing `htmlFor` attributes mapped to their target `<Input>` or `<Textarea>` `id`s. This breaks programmatic association for screen readers, making forms inaccessible.
**Action:** Always ensure that every `<Label>` component has an explicit `htmlFor` attribute that exactly matches the `id` of its corresponding form input element.
