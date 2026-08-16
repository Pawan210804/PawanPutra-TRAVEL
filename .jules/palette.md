## 2026-08-16 - Form Label Accessibility
**Learning:** In this codebase, Radix UI `<Label>` components are frequently used without `htmlFor` attributes. This breaks programmatic association for screen readers, meaning input fields are unlabelled for assistive tech.
**Action:** Always explicitly pass the `htmlFor` attribute to Radix UI `<Label>` components, mapped to the target input's `id` attribute, when building or modifying forms in this project.
