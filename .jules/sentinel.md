## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion in Genkit AI Flows
**Vulnerability:** Genkit AI flows (`suggestDestinationPoisFlow`, `generateTravelTipsFlow`) lacked input length limits on user-provided strings (e.g., `destination`, `tripType`) in their Zod schemas, exposing the application to Denial of Service (DoS) and LLM token exhaustion attacks.
**Learning:** By default, user inputs bound to Genkit prompts can be arbitrarily large. Without constraints, malicious actors can send massive payloads that consume excessive tokens, increasing costs or crashing the AI service.
**Prevention:** Always define explicit input length limits (e.g., `.max(100)`) on user-supplied strings within the Zod schemas used for Genkit AI flows to prevent DoS and token exhaustion attacks.
