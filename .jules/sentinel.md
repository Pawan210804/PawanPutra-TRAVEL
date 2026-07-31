## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Redact Free-Text Location Data (PII) in Logs
**Vulnerability:** The server action `submitBookingInquiry` logged full trip details including `pickup` and `drop` addresses to standard logs.
**Learning:** Free-text location data, such as custom pickup and drop-off addresses, can act as Personally Identifiable Information (PII), especially when linked to timestamps or other trip details. Logging them directly without redaction exposes sensitive user data.
**Prevention:** Explicitly redact sensitive free-text input fields, such as physical addresses, before logging them to server logs or monitoring systems.
