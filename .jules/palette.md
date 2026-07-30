## 2024-07-30 - Radix UI Label Accessibility
**Learning:** Radix UI custom `<Label>` components used in this codebase break programmatic association for screen readers without explicit `htmlFor` attributes mapped to target input `id`s.
**Action:** Always verify and manually attach `htmlFor` on `<Label>` elements and ensure the corresponding input element has a matching `id`.
