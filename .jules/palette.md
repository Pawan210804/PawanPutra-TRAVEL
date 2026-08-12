## 2024-08-12 - Missing htmlFor in Radix UI Label Components
**Learning:** In this project's design system, Radix UI `<Label>` components often lack the `htmlFor` attribute. Without explicitly passing `htmlFor` mapped to the target input's `id`, programmatic association for screen readers is broken, leading to poor form accessibility.
**Action:** When working with forms or adding new input fields, always ensure `<Label>` components include an `htmlFor` attribute that strictly matches the `id` of the associated `<Input>`, `<Textarea>`, or other form control.
