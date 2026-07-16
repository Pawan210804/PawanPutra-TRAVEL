## 2026-07-16 - Explicit Label Associations Needed
**Learning:** Custom Radix UI <Label> components must explicitly pass the htmlFor attribute mapped to the target input's id. Without this, programmatic association for screen readers is broken.
**Action:** Always include htmlFor and id attributes when pairing Radix UI <Label> with form inputs like <Input> and <Textarea>.
