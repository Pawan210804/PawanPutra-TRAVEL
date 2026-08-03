## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion and DoS in Genkit AI Flows
**Vulnerability:** Genkit AI flow schemas (like `GenerateTravelTipsInputSchema` and `SuggestDestinationPoisInputSchema`) accepted unbounded `string` inputs for fields such as `destination` and `tripType`.
**Learning:** Exposing generative AI endpoints without input constraints allows malicious users to submit excessively large strings. This can lead to token exhaustion, unexpected LLM behavior, and Denial of Service (DoS) by maxing out context windows or incurring high API costs.
**Prevention:** Always define explicit maximum length limits (e.g., `.max(100)`) on user-provided strings within Zod validation schemas when defining Genkit inputs to enforce boundaries before the data reaches the LLM.
