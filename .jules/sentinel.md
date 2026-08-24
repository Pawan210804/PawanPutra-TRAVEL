## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.
## 2024-05-18 - Fix Critical PII Exposure in Logging
**Vulnerability:** Free-text location data (pickup and drop addresses) was being logged in plaintext when submitting a booking inquiry, exposing sensitive Personally Identifiable Information (PII) to server logs.
**Learning:** In this codebase, free-text location data must be treated as PII, as it can contain specific addresses identifying individuals or their locations.
**Prevention:** Always explicitly redact sensitive fields (like pickup, drop-off, names, emails, phones) from objects before logging them server-side, e.g., by replacing their values with `[REDACTED]`.
