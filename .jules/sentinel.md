## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion in AI Flows
**Vulnerability:** User inputs passed directly to AI Genkit prompts (like `destination` or `tripType`) lacked length restrictions. An attacker could submit excessively long strings to cause Denial of Service (DoS) by exhausting LLM tokens and driving up API costs.
**Learning:** Zod string validations must always include strict, application-appropriate length limits (e.g., `.max(100)`) before they are fed into AI models. Unbounded string schemas are a major DoS vector in AI features.
**Prevention:** Always append explicit length limits `.max()` to user-supplied string fields in Zod schemas for AI prompt inputs to cap token usage and prevent DoS attacks.
