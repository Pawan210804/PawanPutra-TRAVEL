## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-27 - Prevent Location Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged `tripDetails` including `pickup` and `drop` fields directly to standard logs without redaction.
**Learning:** Free-text location data, such as pickup and drop-off addresses, can act as Personally Identifiable Information (PII) and should not be exposed in server-side logs.
**Prevention:** Redact location data such as pickup and drop-off addresses along with other sensitive PII *before* logging on the server side to ensure sensitive data isn't exposed in production logs.
