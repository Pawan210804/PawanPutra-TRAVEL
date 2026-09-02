## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Sensitive Location Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked free-text location data (`pickup` and `drop` fields) to standard logs.
**Learning:** Free-text location data like pickup and drop-off addresses constitute PII (Personally Identifiable Information) in this project context. Exposing this information in standard logs poses a significant privacy risk and can lead to data leaks in production monitoring.
**Prevention:** Always parse, validate, and explicitly sanitize/redact all PII (including free-text location fields) by replacing them with `[REDACTED]` *before* server-side logging. Only log non-sensitive, necessary data for debugging.
