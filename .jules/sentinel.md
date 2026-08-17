## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent DoS and Token Exhaustion in AI Flows
**Vulnerability:** Genkit AI flows (e.g., in `src/ai/flows/`) were accepting unconstrained string inputs from users, posing a risk of Denial of Service (DoS) and LLM token exhaustion attacks.
**Learning:** When defining Zod validation schemas for Genkit AI flows, always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings to prevent malicious users from sending excessively long inputs.
**Prevention:** Always enforce strict length limits on string inputs within Zod validation schemas used by AI prompts and flows.
