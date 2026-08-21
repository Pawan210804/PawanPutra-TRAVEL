## 2024-05-24 - Fix accessibility of custom Radix UI Labels

**Learning:** Custom Radix UI `<Label>` components require explicitly passing the `htmlFor` attribute mapped to the target input's `id`. Without this, programmatic association for screen readers is broken.
**Action:** Always add `htmlFor` to `<Label>` components and match it with the `id` of the corresponding form element (`<Input>`, `<Textarea>`, `<Button>`, or `<SelectTrigger>`).
