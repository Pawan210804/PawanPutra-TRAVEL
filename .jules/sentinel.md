## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Redact Location Data (PII) from Logs
**Vulnerability:** Server action `submitBookingInquiry` was logging the user's `pickup` and `drop` location fields in plain text. Location data is considered Personally Identifiable Information (PII) and can be used to track individuals.
**Learning:** Even if basic details like name/email/phone are redacted, specific trip endpoints (pickup/dropoff addresses) are sensitive data and should be treated as PII. Logging full addresses creates privacy risks in logging systems.
**Prevention:** Treat free-text location data (like pickup and drop-off addresses) as PII. Ensure such data is explicitly redacted before server-side logging by creating a sanitized copy of the object, replacing sensitive fields with `[REDACTED]`.
