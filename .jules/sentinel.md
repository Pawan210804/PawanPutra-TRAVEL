## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2026-09-03 - Prevent DoS and Token Exhaustion in AI Flows
**Vulnerability:** Genkit AI flows lacked explicit input length validation (.max()) on user-supplied strings, making the endpoints vulnerable to Denial of Service (DoS) and excessive token consumption attacks.
**Learning:** When defining Zod validation schemas for Genkit AI flows, any unbounded string input can be exploited by malicious actors submitting excessively long payloads, leading to degraded service and unexpected LLM billing costs.
**Prevention:** Always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings in Zod schemas for AI features to prevent DoS and token exhaustion attacks.
