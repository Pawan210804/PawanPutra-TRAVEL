## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Genkit DoS and Token Exhaustion Attacks
**Vulnerability:** Genkit AI flows (`generateTravelTips` and `suggestDestinationPois`) were using `z.string()` in their input schemas without length constraints, making the application vulnerable to Denial of Service (DoS) and token exhaustion attacks by submitting excessively large strings to the LLM.
**Learning:** Any user-provided string that will be forwarded to an LLM endpoint must have explicit length limits in its Zod validation schema. Without limits, attackers can send massive payloads causing unnecessary cost, resource starvation, and potential service disruption.
**Prevention:** Always append explicit length limits (e.g., `.max(100)`) to user-supplied string schemas (`z.string()`) in AI flow definitions before they reach Genkit prompts.
