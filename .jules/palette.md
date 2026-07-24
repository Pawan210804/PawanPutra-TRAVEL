
## 2024-07-24 - Explicit Label Associations Required
**Learning:** In this codebase, Radix UI `<Label>` components do not automatically associate with standard inputs or `Textarea`s when nested. Screen readers fail to read the labels for form controls without explicit attribute mapping.
**Action:** Always provide an `htmlFor` attribute on `<Label>` components mapped to an explicit `id` on the target input element to guarantee screen reader accessibility.
