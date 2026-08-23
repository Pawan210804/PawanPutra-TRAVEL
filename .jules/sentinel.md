## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2025-02-18 - Prevent Token Exhaustion and DoS in Genkit AI Flows
**Vulnerability:** User inputs to AI flows (like Genkit `definePrompt` schemas) used `z.string()` without length constraints. This allows malicious actors to send massive strings, potentially exhausting LLM tokens and causing DoS (Denial of Service) and excessive API costs.
**Learning:** Zod string schemas used as inputs for external LLM API calls must be treated as untrusted user inputs with strict boundaries, as long payloads can directly translate to arbitrary cost and performance degradation on the backend.
**Prevention:** Always include explicit `.max(N)` validation constraints on user-supplied strings inside Genkit/zod schema definitions (e.g., `z.string().max(100)`) to enforce reasonable input sizes before invoking AI models.
