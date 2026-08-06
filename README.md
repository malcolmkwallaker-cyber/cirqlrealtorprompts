# Cirql

Cirql is an AI-powered real estate workspace: agents pick a task, answer a
few guided questions, and get polished, brand-voiced work back — listing
marketing, lead follow-up, CMAs, social content, recruiting materials,
and transaction resources.

This is a React + TypeScript + Vite single-page app. See
[`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) for architecture
notes, what's mock vs. real, and exactly where auth/payments/AI-generation
backends should be connected before production.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run lint      # oxlint
```

Copy `.env.example` to `.env.local` and fill in real values once you wire
up a real backend — nothing in this prototype reads those variables yet.

## Status

- ✅ Public landing page, skills library, guided workflows, dashboard,
  demo auth, brand setup wizard, pricing/checkout UI — all functional
  against mock data and mock generation.
- ⚠️ No real backend is connected. Authentication, AI generation, and
  payments are intentionally stubbed with clear in-code notices — see
  `src/services/*Service.ts` and `IMPLEMENTATION_PLAN.md`.
