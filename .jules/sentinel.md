## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2024-10-27 - Unredacted PII in Server Logs (Trip Details)
**Vulnerability:** Free-text location data (`pickup` and `drop` fields in `tripDetails`) were logged in plaintext in server logs within `src/app/actions/booking.ts`. Free-text locations can be highly specific and reveal PII (home addresses, exact locations).
**Learning:** Even if primary identifying details (name, phone, email) are redacted, secondary information like exact locations (pickup/drop addresses) can act as PII and must also be redacted before logging to prevent sensitive data exposure.
**Prevention:** Ensure all fields containing potentially sensitive or identifying free-text data are explicitly masked or redacted before writing to server-side logs.
