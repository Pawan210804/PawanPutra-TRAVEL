## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2026-08-18 - Prevent Token Exhaustion in Genkit AI Flows
**Vulnerability:** Genkit AI flows lacked input length constraints (`.max()`) on user-supplied strings within their Zod schemas.
**Learning:** When defining Zod validation schemas for Genkit AI flows, omitting input length limits on user-supplied strings can allow malicious users to submit excessively large payloads, leading to Denial of Service (DoS) and token exhaustion attacks against the LLM endpoints.
**Prevention:** Always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings in Zod validation schemas for AI flows to prevent token exhaustion and DoS attacks.
