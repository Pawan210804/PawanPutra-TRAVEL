
## 2026-08-17 - Fix Radix UI Label Accessibility
**Learning:** Custom Radix UI `<Label>` components require explicit `htmlFor` attributes in this app to not break programmatic association for screen readers, unlike some native labels that wrap inputs.
**Action:** Always verify that `htmlFor` on the label matches the `id` on the input element for forms.
