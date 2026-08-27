## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2024-05-24 - Missing Input Length Validation on LLM Flow Schemas
**Vulnerability:** Genkit AI flows (`suggest-destination-pois.ts`, `generate-travel-tips.ts`) accepted unbounded user input lengths via `z.string()` in their schemas. This could allow for token exhaustion attacks or Denial of Service (DoS) against the underlying LLM endpoints by submitting extremely large strings.
**Learning:** Zod schemas in AI flow inputs do not have default length limits. Without explicit limits, the application is vulnerable to abuse by sending oversized payloads that consume excessive tokens and compute resources.
**Prevention:** Always include explicit length limits (e.g., `.max(100)`) on user-supplied strings defined in Zod schemas for Genkit AI flows or any endpoint that feeds directly into an LLM.
