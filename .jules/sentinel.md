## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Redact free-text location data in logs
**Vulnerability:** Free-text location data like pickup and drop-off addresses were being logged in plain text in `src/app/actions/booking.ts`. These fields often contain sensitive Personally Identifiable Information (PII) such as home addresses.
**Learning:** Even fields not explicitly labeled as PII (like name, email, phone) can contain PII when they are free-text fields where users might enter sensitive information like their home or work address.
**Prevention:** Always treat free-text location data as PII and explicitly redact it before server-side logging to prevent sensitive data exposure.
