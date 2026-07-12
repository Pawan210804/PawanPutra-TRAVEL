## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.
## 2026-07-12 - Missing Security Headers in Next.js
**Vulnerability:** The application was missing standard HTTP security headers (like Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, etc.), leaving it susceptible to common web vulnerabilities such as clickjacking and MIME-type sniffing.
**Learning:** Next.js requires these to be explicitly configured in `next.config.ts`, as they are not included by default.
**Prevention:** Always verify and enforce essential security headers in the Next.js config using the `headers()` function across all routes `/(.*)`.
