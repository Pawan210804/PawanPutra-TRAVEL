## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.
## 2024-05-24 - [Fix PII exposure in booking logs]
**Vulnerability:** Free-text location data like addresses (pickup, drop-off) were logged without redaction in `src/app/actions/booking.ts`.
**Learning:** Locations like pickup and drop-off are considered PII and can leak sensitive user information into application logs.
**Prevention:** Always redact free-text locations such as addresses before logging.
