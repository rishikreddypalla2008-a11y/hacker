# SafeEyeAI Implementation Notes & Security Compliance Audit

## 1. Overview & Architecture Compliance

SafeEyeAI is an enterprise gateway frontend built for the **"AI Security, Privacy & Trust"** hackathon category. The application provides an isolated proxy frontend interface for prompt sanitization, social-engineering phishing analysis, behavioral anomaly monitoring, and cryptographic audit log verification.

---

## 2. Security Audit & Non-Negotiable Rules Verification

- [x] **Zero AI Provider API Keys in Frontend**: No `VITE_CLAUDE_KEY`, `VITE_OPENAI_KEY`, or AI provider secrets exist anywhere in the frontend repository or `.env` files.
- [x] **No Direct Browser-to-AI Provider Calls**: The frontend only communicates with our backend via `apiClient` using `/api/...`.
- [x] **Masked Data Handling**: Sensitive PII/credentials are masked into placeholder tokens (e.g. `[PII_SSN]`, `[CREDENTIAL]`, `[API_KEY]`) prior to external simulation. Only the original submitter receives the unmasked reply.
- [x] **JWT Auth Integration**: All protected requests automatically attach `Authorization: Bearer <token>` via Axios request interceptor. Central 401 handling clears auth state and redirects to `/login`.
- [x] **Client-Side Sanitization**: Inputs are sanitized and validated on the client side prior to dispatch.

---

## 3. Mocked vs. Real API Integration

- **Axios Infrastructure**: Fully implemented in `src/api/client.js` with base URL from `VITE_API_BASE_URL` (defaults to `/api`).
- **Mock Layer**: Built in `src/api/mocks.js`, enabled when `VITE_USE_MOCKS` is `true` (default).
  - Simulates realistic network delay (450ms).
  - Performs regex and contextual PII/credential span extraction.
  - Analyzes message urgency, domain spoofing, and credential harvesting threats.
  - Generates SHA-256 style hash chain (`prevHash` → `hash`) for the audit log.
- **Backend Teammate Integration**: To connect to a live Express backend, simply set `VITE_USE_MOCKS=false` and point `VITE_API_BASE_URL` to the Express server address. No code changes are required in frontend components.

---

## 4. Four Core Pillars Mapping

1. **Safeguarding Sensitive Info**: `Prompt Redaction Shield` (`/scan/redaction`)
2. **Threat Detection (Phishing)**: `Phishing & Social-Engineering Analyzer` (`/scan/phishing`)
3. **Threat Detection (Anomalies)**: `Behavioral Anomaly Detector` (`/admin/anomalies`)
4. **Transparency & Trust**: `Hash-chained Audit Log` (`/admin/audit-log`)
