## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.
## 2024-05-18 - [PII Redaction for Location Data in Logs]
**Vulnerability:** Unredacted free-text location data (like pickup and drop-off addresses in trip details) logged to console can expose PII.
**Learning:** Free-text location data must be explicitly redacted before server-side logging to prevent sensitive data exposure.
**Prevention:** When logging data containing free-text location data, explicitly replace sensitive fields with '[REDACTED]' before logging.
