## 2024-10-25 - Radix UI Label Accessibility
**Learning:** In this project's design system, Radix UI `<Label>` components do not automatically associate with inputs. They require an explicit `htmlFor` attribute mapped to the target input's `id` for proper screen reader accessibility.
**Action:** Always ensure custom `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id` when creating or modifying forms.
