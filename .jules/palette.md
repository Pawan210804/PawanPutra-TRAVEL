## 2023-10-27 - Missing htmlFor in Radix UI Labels
**Learning:** Custom Radix UI `<Label>` components in this app's codebase (like in `inquiry-form.tsx` and `booking-system.tsx`) frequently omit the `htmlFor` attribute. Without this, programmatic association for screen readers is broken, making forms inaccessible.
**Action:** Always ensure `<Label>` components explicitly pass the `htmlFor` attribute mapped to the target input's `id`.
