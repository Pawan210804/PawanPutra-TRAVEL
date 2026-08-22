## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Missing Input Length Constraints for AI Flows
**Vulnerability:** The Zod schemas defining inputs for the AI flows (`GenerateTravelTipsInputSchema` and `SuggestDestinationPoisInputSchema`) did not constrain the length of string inputs (`destination` and `tripType`).
**Learning:** When defining Zod validation schemas for Genkit AI flows, failing to limit input strings allows users to supply arbitrarily long strings. This can lead to Denial of Service (DoS) and token exhaustion attacks against LLM endpoints.
**Prevention:** Always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings in validation schemas to prevent excessively large inputs from reaching AI services.
