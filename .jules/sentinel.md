## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Missing Input Length Limits on Genkit AI Flows
**Vulnerability:** Genkit AI flow inputs lacked explicit string length limits (e.g., .max(100)). This could allow an attacker to send massive string payloads, leading to Denial of Service (DoS) and excessive token consumption (token exhaustion attacks) against the LLM endpoints.
**Learning:** Relying solely on type checking (e.g., z.string()) is insufficient for inputs passed directly to LLM prompts, as the cost scales with the length of the string.
**Prevention:** Always enforce explicit input length limits (like .max()) on all user-provided strings within Zod validation schemas for AI flows to cap token usage and prevent DoS.
