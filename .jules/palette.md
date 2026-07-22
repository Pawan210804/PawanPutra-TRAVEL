## 2024-05-14 - Radix UI Label Accessibility
**Learning:** Custom Radix UI `<Label>` components in this codebase do not automatically associate with their corresponding form inputs if they do not wrap the input directly. This causes critical accessibility issues where labels are not programmatically associated for screen readers.
**Action:** Always explicitly pass the `htmlFor` attribute to `<Label>` mapped to the target input's `id`.
