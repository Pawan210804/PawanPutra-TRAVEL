## 2024-05-24 - Form Label Accessibility with Radix UI
**Learning:** Custom Radix UI `<Label>` components in this codebase require explicitly passing the `htmlFor` attribute mapped to the target input's `id`. Without this mapping, programmatic association for screen readers is broken.
**Action:** Always verify that `<Label>` elements have a corresponding `htmlFor` attribute that matches the `id` of the related `<Input>` or `<Textarea>` component when modifying or creating forms.
