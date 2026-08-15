## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Genkit AI DoS and Token Exhaustion
**Vulnerability:** Genkit AI input flows (`SuggestDestinationPoisInputSchema`, `GenerateTravelTipsInputSchema`) used unbounded `z.string()` definitions for `destination` and `tripType`.
**Learning:** Accepting unbounded user strings into AI prompts allows malicious actors to send massive payloads, leading to potential Denial of Service (DoS) attacks and severe LLM token exhaustion, causing unexpected billing spikes.
**Prevention:** Always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings within Zod validation schemas for AI flows to enforce reasonable limits before the data reaches the LLM.
