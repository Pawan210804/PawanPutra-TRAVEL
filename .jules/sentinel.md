## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Missing Input Length Limits in AI Flows (DoS risk)
**Vulnerability:** Unbounded user input in Genkit AI flows (`suggest-destination-pois.ts` and `generate-travel-tips.ts`) could allow attackers to send massive string payloads, potentially causing token exhaustion or DoS against the AI API.
**Learning:** Just like database queries or traditional API endpoints, input validation schema for AI prompts *must* include strict length limits to prevent token-based attacks and abuse of AI features.
**Prevention:** Always use `.max()` or equivalent length validators on Zod schemas that are used as inputs to AI prompts.
