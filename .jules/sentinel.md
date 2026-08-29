## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Missing Input Length Limits in AI Flows
**Vulnerability:** Genkit AI flows (`generate-travel-tips.ts`, `suggest-destination-pois.ts`) accepted unbounded user strings for `destination` and `tripType` parameters.
**Learning:** LLM endpoints are highly susceptible to token exhaustion and Denial of Service (DoS) attacks if users can supply massive strings (e.g., passing a 1MB string as a destination). Even when using schema validation, missing explicit `.max()` limits leaves this vector open.
**Prevention:** When defining Zod validation schemas for AI flows or any user-supplied strings, always include explicit input length limits (e.g., `.max(100)`) to prevent DoS and token exhaustion attacks.
