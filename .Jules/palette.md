## 2024-07-14 - Radix UI Label Associations
**Learning:** In this project, custom Radix UI `<Label>` components do not automatically associate with inputs for screen readers unless explicitly linked using `htmlFor` on the label and `id` on the input. This affects complex components like `booking-system` and `inquiry-form`.
**Action:** Always manually assign `htmlFor` and `id` when using `<Label>` components to ensure screen readers programmatically associate the label with its corresponding `<Input>` or `<Textarea>`.
