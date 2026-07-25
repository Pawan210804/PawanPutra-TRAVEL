## 2026-07-25 - Fix missing htmlFor and id in Radix UI forms
**Learning:** For accessibility in this codebase, ensure custom Radix UI <Label> components explicitly pass the htmlFor attribute mapped to the target input's id. Without this, programmatic association for screen readers is broken.
**Action:** Always add htmlFor to <Label> and id to <Input>/<Textarea>.
