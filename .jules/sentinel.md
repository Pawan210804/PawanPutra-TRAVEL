## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2026-09-04 - Treat Location Data as PII
**Vulnerability:** Location data (pickup and drop-off addresses) were logged as plaintext to standard logs in `submitBookingInquiry`.
**Learning:** In contexts like trip booking, free-text location data can directly identify where users live, work, or frequently travel, making it Personally Identifiable Information (PII) that should not be exposed in server logs.
**Prevention:** Redact free-text location data (like pickup and destination addresses) alongside traditional PII (names, emails) before server-side logging by explicitly replacing sensitive fields with `[REDACTED]`.
