## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2024-08-09 - Explicit Input Length Bounds in Genkit AI Flows
**Vulnerability:** User-supplied strings in Genkit AI flows (e.g., `destination`, `tripType`) lacked explicit length validation (like `.max(100)`), making the application vulnerable to Denial of Service (DoS) and token exhaustion attacks against the LLM endpoints via extremely long input strings.
**Learning:** Genkit validation relies on Zod schemas, which default to unbounded strings unless explicitly constrained. Unbounded input to an LLM can consume significant tokens and resources, potentially leading to increased costs and service degradation.
**Prevention:** Always define explicit maximum length constraints (e.g., `.max(100)`) on user-supplied strings within Zod input schemas for AI flows (like `src/ai/flows`).
