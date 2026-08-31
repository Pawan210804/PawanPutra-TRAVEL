## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2026-08-31 - Prevent DoS via Genkit Flow Input Constraints
**Vulnerability:** User inputs to AI Genkit flows (`suggest-destination-pois.ts` and `generate-travel-tips.ts`) lacked explicit maximum length constraints, creating a vulnerability to Denial of Service (DoS) and token exhaustion attacks.
**Learning:** LLM endpoints are particularly susceptible to performance degradation and increased costs when fed excessively large input strings. Zod schemas must restrict input size before the data hits the prompt or AI flow.
**Prevention:** Always define explicit string length limits (e.g., `.max(100)`) on all `z.string()` schema definitions that process user input for AI flows.

## 2026-08-31 - Mask Free-Text Location Data as PII
**Vulnerability:** Server-side logging exposed free-text location data (like pickup and drop-off addresses) which can be considered Personally Identifiable Information (PII) when combined with other booking details.
**Learning:** In booking systems, location data such as pickup/drop-off points are highly sensitive and can identify users' homes or specific routines, thus requiring identical redaction protocols to names or emails.
**Prevention:** When logging booking or trip details on the server, ensure that all free-text location fields are explicitly masked or replaced with `[REDACTED]` to prevent exposure in monitoring systems.
