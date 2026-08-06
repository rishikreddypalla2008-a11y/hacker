# SafeEyeAI Frontend — AI Security Gateway

SafeEyeAI is a modern React + Vite frontend application for enterprise AI prompt sanitization, phishing threat detection, behavioral anomaly tracking, and hash-chained audit logging.

## Tech Stack
- **Framework**: React 18 + Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS (Dark security theme with Slate base and Teal accent)
- **HTTP Client**: Axios with Bearer token & 401 response interceptors
- **Analytics**: Recharts
- **Icons**: `lucide-react`

## Quick Start

```bash
# 1. Install dependencies
cd frontend
npm install

# 2. Run local development server
npm run dev
```

The application will launch at `http://localhost:5173`.

## Environment Variables

Create a `.env` file in `frontend/` if connecting to a live backend:

```env
# Base URL for Express backend REST API
VITE_API_BASE_URL=http://localhost:5000/api

# Enable mock layer for offline / demo presentation (default: true)
VITE_USE_MOCKS=true
```

## Feature Overview

- **Landing Page (`/`)**: Core 4 pillars, live interactive gateway interceptor demo, and system architecture.
- **Role-Aware Auth (`/login`, `/register`)**: Quick pre-fill demo buttons for Employee and SecOps Admin roles.
- **Prompt Redaction Shield (`/scan/redaction`)**: Live PII/Credential highlight, placeholder token masking, and unmasked reply viewer.
- **Phishing Analyzer (`/scan/phishing`)**: Threat score gauge (0-100), explainable red flag breakdown, and action recommendations.
- **Audit Log Viewer (`/admin/audit-log`)**: Append-only hash chain viewer with `prevHash` → `hash` verification.
- **SecOps Admin Suite (`/admin`, `/admin/anomalies`, `/admin/users`)**: KPI metrics and Recharts telemetry graphs.
