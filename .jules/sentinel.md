## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Redact free-text location data
**Vulnerability:** The server action `submitBookingInquiry` was logging free-text location data (`pickup` and `drop` fields from `tripDetails`) which is considered PII in this project.
**Learning:** In addition to names, emails, and phone numbers, free-text location data like pickup and drop-off addresses must be treated as PII and redacted before server-side logging to prevent sensitive data exposure.
**Prevention:** Ensure that all fields containing free-text location data are explicitly replaced with `[REDACTED]` when logging form data or other inputs on the server.
