## 2024-11-20 - Custom Component Label Accessibility
**Learning:** Radix UI `<Label>` components (used as `@/components/ui/label`) require explicit `htmlFor` attributes mapped to the target input's `id`. Without this, programmatic association for screen readers is broken, unlike standard HTML where nesting input inside label can sometimes work.
**Action:** Always verify that `<Label>` components include an explicit `htmlFor` prop, and the corresponding `<Input>` or `<Textarea>` has a matching `id` prop.
