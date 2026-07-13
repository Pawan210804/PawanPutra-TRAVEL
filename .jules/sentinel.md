## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.
## 2024-05-24 - [Add Global Security Headers]
**Vulnerability:** Missing fundamental security headers across the application.
**Learning:** The application was deployed without standard protections against clickjacking, MIME-type sniffing, and cross-site scripting (XSS) at the HTTP layer, relying entirely on application-level logic.
**Prevention:** Ensured all future deployments will enforce secure transport and limit origin-based attacks by adding a global `headers()` block in `next.config.ts`.
