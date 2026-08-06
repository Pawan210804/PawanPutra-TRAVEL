## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion DoS Risk in AI Flows
**Vulnerability:** AI flows using Genkit and Zod lacked explicit input length limits for user-supplied strings (like destination, trip type).
**Learning:** Without explicit `.max()` limits in Zod schema validations for AI flows, an attacker could supply extremely large inputs. This can lead to token exhaustion DoS attacks against the LLM endpoints, causing high costs or rate limits.
**Prevention:** When defining Zod validation schemas for AI flows (e.g., in `src/ai/flows`), always include explicit input length limits (e.g., `.max(100)`) on user-supplied strings to prevent Denial of Service (DoS) and token exhaustion attacks.
