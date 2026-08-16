## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Genkit AI Denial of Service via Token Exhaustion
**Vulnerability:** Genkit AI flows (`generateTravelTips` and `suggestDestinationPois`) accepted user string inputs (`destination`, `tripType`) without maximum length validations, exposing the AI endpoints to Denial of Service (DoS) attacks and token exhaustion via massive payloads.
**Learning:** External AI inference endpoints are extremely sensitive to input length. Unbounded user inputs directly fed into LLM prompts can result in severe financial damage, service downtime, and token quota exhaustion. Always enforce strict bounds at the earliest possible entry point.
**Prevention:** Always include explicit length limits (e.g., `.max(100)`) on user-supplied strings inside Zod validation schemas prior to routing inputs to any Genkit flow or downstream AI services.

## 2025-02-18 - Prevent Free-Text Location Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged free-text locations (`pickup` and `drop` fields within `tripDetails`) directly to the server logs without redaction. Free-text inputs for locations often contain exact physical addresses, which qualify as Personally Identifiable Information (PII).
**Learning:** Not all PII is obviously named "name" or "email". Free-text physical location fields (such as pickup addresses) represent sensitive user movement data and must be protected as rigorously as standard PII.
**Prevention:** Treat any unconstrained physical location data as PII. Explicitly redact location fields (e.g., `pickup` and `drop`) before server-side logging, just as with customer names or emails, to prevent location data leaks in monitoring systems.
