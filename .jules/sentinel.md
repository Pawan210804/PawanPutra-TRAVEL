## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Genkit AI Token Exhaustion and DoS
**Vulnerability:** Genkit AI flows (`suggest-destination-pois` and `generate-travel-tips`) accepted arbitrary length string inputs without constraints, allowing for potential token exhaustion and DoS attacks against LLM endpoints.
**Learning:** Genkit workflows frequently use user inputs to construct LLM prompts. Missing string length validations (e.g. `.max(100)`) on user inputs can lead to uncontrolled prompt expansion and unbounded resource consumption.
**Prevention:** Always define explicit length limits (e.g., using `z.string().max(...)`) on all user-provided strings within Genkit Zod schemas to limit token consumption and prevent application-level DoS attacks against backend LLMs.
