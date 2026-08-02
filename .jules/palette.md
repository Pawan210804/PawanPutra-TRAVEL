## 2024-05-18 - Radix UI Label Association

**Learning:** Custom Radix UI `<Label>` components do not automatically associate with their corresponding input fields unless explicitly configured. Without an `htmlFor` attribute that maps to the target input's `id`, programmatic association for screen readers is broken, creating an accessibility issue.
**Action:** Always ensure custom Radix UI `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`.
