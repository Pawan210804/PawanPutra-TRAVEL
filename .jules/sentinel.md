## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Missing Input Length Limits in Genkit Flows
**Vulnerability:** User inputs to AI models in `src/ai/flows/*.ts` (like destination and tripType) lacked string length boundaries (.max).
**Learning:** Passing unbounded user strings directly to LLMs creates significant risks of Denial of Service (DoS) and token exhaustion attacks. Attackers can submit arbitrarily long strings which will crash the system or rapidly consume API quotas.
**Prevention:** When defining Zod validation schemas for Genkit AI flows, always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings.
