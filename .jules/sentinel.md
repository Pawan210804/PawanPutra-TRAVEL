## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion in AI Flows
**Vulnerability:** AI flow input schemas lacked length limits on free-text inputs, allowing excessively long strings.
**Learning:** Passing unbounded strings to LLMs can lead to Denial of Service (DoS) and token exhaustion attacks against the LLM endpoints, potentially incurring high costs or application crashes.
**Prevention:** Always enforce explicit input length limits (e.g., `.max(100)`) on user-supplied strings within Zod validation schemas for Genkit AI flows.
