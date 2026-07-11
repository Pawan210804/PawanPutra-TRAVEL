## 2025-02-28 - Missing Label-Input Associations
**Learning:** Found multiple instances where form inputs (`<Input>`, `<Textarea>`) were visually grouped with `<Label>` components but lacked semantic association via `htmlFor` and `id` attributes. This severely breaks screen reader accessibility and degrades usability since clicking the label doesn't focus the input.
**Action:** Always ensure `<Label>` components have an `htmlFor` attribute that strictly matches the `id` of its corresponding input field.
