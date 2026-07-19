## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Sensitive Data Exposure in Logs (Booking Actions)
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including free-text location data (`pickup` and `drop` fields in `tripDetails`) directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details like addresses and locations. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools. Even seemingly innocuous fields like 'pickup' or 'drop' can contain highly specific residential addresses.
**Prevention:** Always parse, validate, and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging, and explicitly replace sensitive fields like free-text locations with `[REDACTED]`.
