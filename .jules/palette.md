## 2024-05-18 - Missing Accessibility in Radix UI Custom Labels
**Learning:** Custom Radix UI `<Label>` components do not automatically associate with inputs in this codebase. They require explicit `htmlFor` attributes mapped to the target input's `id` to ensure screen readers can programmatically identify the fields correctly. Without this explicit linkage, the accessibility flow breaks.
**Action:** Always ensure that any `<Label>` component used in forms explicitly passes the `htmlFor` attribute that exactly matches the corresponding `id` on the `<Input>` or `<Textarea>` element.
