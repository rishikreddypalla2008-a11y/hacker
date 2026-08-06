# SafeEyeAI Backend — Supabase & Express Gateway

Node.js + Express backend service for SafeEyeAI AI security, prompt redaction, phishing analysis, behavioral anomaly detection, and tamper-evident audit logging.

## Tech Stack
- **Server Framework**: Node.js + Express.js
- **Database Client**: `@supabase/supabase-js` (Service Role Key server-side)
- **Auth**: JWT access token + rotating refresh token stored as SHA-256 hash
- **Password Hashing**: `bcrypt` (cost 12)
- **Validation**: `zod` schema middleware on every endpoint
- **Rate Limiting**: `express-rate-limit` on `/api/auth/*`
- **AI Models**:
  - `claude-haiku-4-5-20251001` for prompt redaction scans
  - `claude-sonnet-5` for phishing analysis & anomaly executive summaries

---

## Supabase SQL Schema Execution

Before running the backend for the first time, execute the SQL schema in your **Supabase SQL Editor**:

```sql
create extension if not exists "uuid-ossp";

create table users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  password_hash text not null,
  full_name text,
  role text not null default 'employee' check (role in ('employee','admin')),
  created_at timestamptz not null default now()
);

create table refresh_tokens (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  token_hash text not null,
  expires_at timestamptz not null default now(),
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);

create table redaction_scans (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  masked_prompt text not null,
  entities_detected jsonb not null default '[]',
  model_used text not null,
  created_at timestamptz not null default now()
);

create table phishing_analyses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  channel text not null check (channel in ('email','sms','dm')),
  risk_score int not null check (risk_score between 0 and 100),
  verdict text not null,
  red_flags jsonb not null default '[]',
  explanation text,
  created_at timestamptz not null default now()
);

create table anomaly_flags (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete set null,
  flag_type text not null,
  severity text not null check (severity in ('low','medium','high')),
  summary text not null,
  created_at timestamptz not null default now()
);

create table audit_log (
  id bigserial primary key,
  event_type text not null,
  user_id uuid references users(id) on delete set null,
  metadata jsonb not null default '{}',
  prev_hash text not null,
  entry_hash text not null,
  created_at timestamptz not null default now()
);

alter table users enable row level security;
alter table refresh_tokens enable row level security;
alter table redaction_scans enable row level security;
alter table phishing_analyses enable row level security;
alter table anomaly_flags enable row level security;
alter table audit_log enable row level security;
```

---

## Quick Start

```bash
# 1. Install dependencies
cd backend
npm install

# 2. Copy .env.example and populate variables
cp .env.example .env

# 3. Start development server
npm run dev
```

---

## API Endpoints Reference

### Authentication (`/api/auth`)
- `POST /api/auth/register` — `{ email, password, fullName }` → bcrypt (cost 12), user creation, access & refresh token pair.
- `POST /api/auth/login` — `{ email, password }` → password validation, token pair.
- `POST /api/auth/refresh` — `{ refreshToken }` → token hash lookup & rotation.
- `POST /api/auth/logout` — `{ refreshToken }` → revokes refresh token.
- `GET /api/auth/me` — current authenticated user.

### Security Features
- `POST /api/redaction/scan` — DLP prompt redaction (`claude-haiku-4-5-20251001`).
- `POST /api/phishing/analyze` — Social engineering threat analyzer (`claude-sonnet-5`).
- `GET /api/anomaly/summary` — Admin plain-English executive summary (`claude-sonnet-5`).
- `GET /api/audit/log` — Paginated audit trail.
- `GET /api/audit/verify` — SHA-256 cryptographic hash chain verification.
- `GET /api/admin/stats` — Telemetry & analytics metrics.
