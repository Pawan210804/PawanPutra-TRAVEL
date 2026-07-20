## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Treat Free-Text Location Data as PII
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked free-text location data (`pickup` and `drop` fields) to standard logs, which may contain sensitive personal information (like home addresses).
**Learning:** Free-text location data (like pickup and drop-off addresses in trip details) should be treated as Personally Identifiable Information (PII) in this project, as they can reveal sensitive user locations.
**Prevention:** Ensure such data is explicitly redacted before server-side logging to prevent sensitive data exposure. When redacting, use spread operators to preserve non-sensitive fields while replacing PII with `[REDACTED]`.
