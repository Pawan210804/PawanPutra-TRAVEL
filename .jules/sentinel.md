## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent DoS and Token Exhaustion in AI Flows
**Vulnerability:** User-supplied strings in Genkit AI flow schemas (e.g., `destination`, `tripType`) lacked explicit length limits, allowing potentially massive payloads to be sent to the LLM endpoint.
**Learning:** Genkit AI flows process unstructured string inputs into LLM prompts. Without Zod `.max()` constraints, an attacker could submit extremely large strings, leading to Denial of Service (DoS) attacks, unexpected token exhaustion, and inflated API costs.
**Prevention:** Always define explicit input length constraints (e.g., `.max(100)`) on string fields in Zod validation schemas for AI flow inputs, especially for free-text fields like destinations or user queries.
