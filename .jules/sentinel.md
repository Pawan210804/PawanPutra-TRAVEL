## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion via Input Length Limits in AI Flows
**Vulnerability:** Genkit AI flows (`suggestDestinationPois` and `generateTravelTips`) accepted unbounded user string inputs (like `destination` and `tripType`) directly into prompt templates.
**Learning:** Accepting unbounded text inputs into LLM prompts creates a Denial of Service (DoS) vulnerability. Malicious actors can supply excessively long strings to cause token exhaustion, resulting in higher LLM API costs or service outages.
**Prevention:** Always define robust length boundaries (e.g., `.max(100)`) on user-supplied string fields using Zod or similar validation schemas *before* passing them into AI prompts.
