## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2024-05-24 - Partial PII Redaction
**Vulnerability:** Location data (pickup/drop addresses) was logged in plaintext while customer names/phones were redacted.
**Learning:** Developers often correctly identify obvious PII (names, emails) but miss context-specific PII like exact location addresses in trip or booking details.
**Prevention:** Treat all user-provided free-text fields as potential PII. When redacting logs, review all fields in the payload, especially location/address data, not just standard contact information.
