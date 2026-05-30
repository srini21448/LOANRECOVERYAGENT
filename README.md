# Settlie AI

AI-powered Loan Recovery Automation Platform for banks, NBFCs, fintech companies, microfinance institutions, and recovery agencies.

## Stack

- React, Vite, TypeScript, Tailwind CSS, shadcn-style components
- React Router, TanStack Query, Zustand, React Hook Form, Zod
- Supabase PostgreSQL, Auth, RLS, Realtime, Storage, Edge Functions
- n8n automation workflows
- Razorpay, OpenAI, Gemini fallback, Twilio, WhatsApp Business, Resend, Cloudinary, Sentry
- GitHub Actions and Vercel-ready frontend deployment

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://127.0.0.1:5173`.

The app can run with demo data for local UI review. Set `VITE_ENABLE_DEMO_DATA=false` and configure Supabase variables to use live backend data.

## Supabase Setup

```bash
supabase start
supabase db reset
supabase functions serve
```

Apply `supabase/migrations/20260528170000_initial_schema.sql`, then configure Edge Function secrets from `supabase/.env.example`.

Important secrets:

- `SUPABASE_SERVICE_ROLE_KEY`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`
- `OPENAI_API_KEY`
- `GEMINI_API_KEY`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `RESEND_API_KEY`
- `CLOUDINARY_URL`

## n8n Workflows

Import the JSON files from `n8n/workflows`:

- EMI reminder
- Missed payment follow-up
- AI voice call
- Escalation workflow
- Payment confirmation
- Daily analytics report
- Failed payment handling

For self-hosting:

```bash
cd n8n
docker compose up -d
```

## Production Notes

- Keep Supabase service-role keys out of the browser.
- Configure Razorpay webhooks to call the `razorpay-webhook` Edge Function.
- Enable Sentry DSN in production.
- Use separate Supabase projects and Razorpay keys for dev, staging, and production.
- Review RLS policies before adding borrower self-service writes.

## Validation

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```
