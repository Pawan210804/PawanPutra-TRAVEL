## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2024-05-15 - Missing input validation length limits in Genkit AI flows
**Vulnerability:** Genkit AI flows (`SuggestDestinationPoisInputSchema`, `GenerateTravelTipsInputSchema`) lacked string length limits (`.max()`) on user-supplied input (e.g. `destination`).
**Learning:** Without explicit bounds on string fields that get fed to an LLM, attackers can submit massive inputs (e.g., thousands of characters) to cause Denial of Service (DoS) via token exhaustion, rate-limiting the application's AI credentials, or increasing API costs.
**Prevention:** Always define explicit length limits (e.g., `.max(100)`) on `z.string()` in Zod schemas for user-facing inputs, especially those passed as variables into AI prompts.
