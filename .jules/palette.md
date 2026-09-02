## 2026-09-02 - Radix UI Label Accessibility
**Learning:** For accessibility in this codebase, custom Radix UI <Label> components require explicitly passing the htmlFor attribute mapped to the target input's id. Without this, programmatic association for screen readers is broken.
**Action:** Always ensure that when using the <Label> component, you also add an id to the target input element and set the htmlFor property on the label to match the id.
