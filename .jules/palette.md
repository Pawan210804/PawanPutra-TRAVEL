## 2026-08-14 - Radix UI Label A11y
**Learning:** Custom Radix UI <Label> components in this codebase are prone to missing `htmlFor` attributes, breaking accessibility.
**Action:** Always ensure `htmlFor` is explicitly mapped to the target input's `id`.
