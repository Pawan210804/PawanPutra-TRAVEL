## 2025-02-18 - Prevent Sensitive Data Exposure in Logs
**Vulnerability:** Server action `submitBookingInquiry` logged full, unmasked PII (Personally Identifiable Information) including names, emails, and phone numbers directly to standard logs.
**Learning:** Next.js Server actions frequently pass user form data which may contain sensitive details. Console logging `formData` or input objects without redaction silently creates severe data leaks in production monitoring tools.
**Prevention:** Always parse, validate (using zod or similar), and sanitize/redact inputs containing PII *before* logging them on the server side. Only log the data necessary for debugging (e.g. trip details), and explicitly replace sensitive fields with `[REDACTED]`.

## 2024-05-18 - Prevent PII Leakage in Server Logging
**Vulnerability:** The server action `submitBookingInquiry` in `src/app/actions/booking.ts` was logging the entire `tripDetails` object without redacting sensitive user input (like `pickup` and `drop` addresses), which exposed Personally Identifiable Information (PII) to server logs.
**Learning:** Directly spreading or logging validated input objects, particularly those dealing with location data or user addresses, often inadvertently leaks PII because these fields are considered sensitive in the context of user travel paths.
**Prevention:** Always explicitly overwrite or pick/omit sensitive fields when logging input objects. Use spread operators defensively (e.g., `{ ...tripDetails, pickup: '[REDACTED]', drop: '[REDACTED]' }`).

## 2024-05-18 - Prevent LLM Token Exhaustion (DoS) via Unbounded Inputs
**Vulnerability:** The Genkit AI flow schemas in `src/ai/flows/suggest-destination-pois.ts` and `src/ai/flows/generate-travel-tips.ts` accepted unconstrained strings for fields like `destination` and `tripType`.
**Learning:** Unconstrained user inputs flowing directly into AI prompts create a Token Exhaustion / Denial of Service (DoS) vulnerability. A malicious actor can submit massive strings, exhausting the application's LLM context window and billing limits.
**Prevention:** Always enforce strict length limits (e.g., `.max(100)`) on all user-controlled string inputs fed into Genkit AI flows or any external LLM prompt schemas.
