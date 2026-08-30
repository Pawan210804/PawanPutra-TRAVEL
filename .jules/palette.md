## 2024-08-30 - Add explicit htmlFor attributes to custom Radix UI Labels
**Learning:** In this codebase, the custom Radix UI `<Label>` component must explicitly pass the `htmlFor` attribute mapped to the target input's `id`. Without this explicit mapping, the programmatic association for screen readers is broken.
**Action:** Always verify and manually attach `htmlFor` on `<Label>` and `id` on the corresponding `<Input>`/`<Textarea>` when building or maintaining forms using the Radix UI primitives in this project.
