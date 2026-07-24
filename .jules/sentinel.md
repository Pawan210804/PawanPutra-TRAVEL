## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2026-07-24 - Treat Free-Text Location Data as PII
**Vulnerability:** Server action `submitBookingInquiry` was logging free-text location data (`pickup` and `drop` fields) without redaction.
**Learning:** In ride-booking contexts, user addresses or locations input in free-text fields can be just as sensitive as names or phone numbers. These must be treated as PII to avoid accidental exposure of users' homes, workplaces, or habits.
**Prevention:** explicitly redact any free-text location inputs alongside traditional PII (name, email, phone) before writing to server logs.
