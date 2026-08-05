
## 2024-05-24 - Explicit Label Associations Required for Radix UI
**Learning:** In this codebase, Radix UI custom `<Label>` components do not automatically associate with their child or sibling inputs. Omitting the `htmlFor` attribute mapped to a corresponding input `id` breaks programmatic association for screen readers, severely impacting accessibility for visually impaired users relying on assistive technologies.
**Action:** Always explicitly provide an `htmlFor` attribute on `<Label>` components and ensure it exactly matches the `id` of the target `<Input>` or `<Textarea>` element whenever creating or modifying forms.
