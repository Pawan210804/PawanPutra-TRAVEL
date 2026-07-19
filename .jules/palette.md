## 2026-07-19 - Explicit htmlFor in Radix UI Labels
**Learning:** Custom Radix UI `<Label>` components in this codebase (like in `inquiry-form.tsx` and `booking-system.tsx`) require explicit `htmlFor` mappings to the target input's `id`. Otherwise, programmatic association for screen readers is broken.
**Action:** Always ensure that any `<Label>` added or modified correctly sets `htmlFor` mapped to the `id` of its respective input/textarea.
