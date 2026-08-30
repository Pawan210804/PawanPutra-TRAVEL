## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2026-08-30 - Prevent DoS and Token Exhaustion Attacks in AI Flows
**Vulnerability:** Genkit AI flow schemas (e.g., `GenerateTravelTipsInputSchema` and `SuggestDestinationPoisInputSchema`) lacked explicit input length limits for user-supplied strings passed to LLM endpoints.
**Learning:** Unrestricted string inputs passed to LLM endpoints create a significant Denial of Service (DoS) and token exhaustion vulnerability, allowing attackers to maliciously inflate operational costs and degrade service availability by submitting massive payloads.
**Prevention:** When defining Zod validation schemas for AI flows or LLM prompts, always include explicit, strict length limits (e.g., `.max(100)`) on user-supplied strings to limit payload size before it is sent to the LLM endpoint.
