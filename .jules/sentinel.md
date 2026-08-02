## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Missing Input Length Limits in Genkit AI Flows
**Vulnerability:** Genkit AI flows (e.g., `generate-travel-tips.ts`, `suggest-destination-pois.ts`) lacked explicit length limits on user-supplied input strings defined in Zod schemas. This could allow attackers to send excessively long strings, potentially causing Denial of Service (DoS) or token exhaustion attacks against the LLM endpoints.
**Learning:** In Genkit flows, user input validation defined by Zod schemas (`inputSchema`) acts as the primary defense before data reaches the LLM. Standard `z.string()` definitions do not enforce maximum length, making the application vulnerable to resource exhaustion.
**Prevention:** Always define explicit input length limits (e.g., `.max(100)`) on user-supplied strings within Zod validation schemas for Genkit AI flows to prevent DoS and token exhaustion attacks.
