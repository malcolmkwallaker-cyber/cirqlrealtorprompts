# Cirql — Implementation Plan & Notes

## What this was

The repo previously held a single static `index.html`: a password-gated
("`cirql25`") catalog grid of real estate prompts. That password screen was
the first thing every visitor saw, the names were dev-style slugs
(`listing-description-writer`), and there was no way to actually run
anything — every card just displayed metadata.

## What this is now

A full React/TypeScript/Vite single-page app: a public marketing site, a
skills library, a guided multi-step workflow engine with mock AI
generation, a brand profile system, demo auth, and a dashboard. Same
underlying catalog of ~70 real estate skills (all preserved, none deleted),
now with human-friendly names, deliverables, time-saved estimates, and
either a bespoke guided workflow (4 flagship skills) or a quick generic
one built from a shared schema.

## Stack decision

- **Vite + React 19 + TypeScript** — the repo had no framework baked in
  (single HTML file), so this was a green light to pick one. React fits
  the reusable-component / centralized-state requirements directly.
- **Tailwind v4** (CSS-first `@theme`) for design tokens — one place
  (`src/index.css`) controls color, radius, shadow, motion for the whole
  app.
- **react-router-dom** for real routes (not `display:none` panels).
- **zustand** (+ `persist`) for auth/brand/library/UI state — small,
  no boilerplate, easy to later swap the persistence layer for a real
  backend without touching consuming components.
- **lucide-react** for icons.

## Architecture

```
src/
  types/            Central data model (User, BrandProfile, Skill, Generation, Playbook, ...)
  data/             Skill catalog, categories, playbooks, testimonials, pricing, FAQ, compliance copy
  services/         generationService (mock AI), authService (demo auth), paymentService (checkout stub)
  store/            zustand stores: auth, brand profile, library (favorites/generations), ui (toasts/nav)
  lib/               format helpers, category icon map, dialog/hash-scroll hooks, library helpers
  components/
    ui/              Button, Card, Modal, Drawer, Tabs, FormField controls, ProgressBar, Toasts
    layout/          Header, Footer, MobileNav, AppLayout, FocusLayout, Logo
    marketing/       Hero, InteractiveDemo, Testimonials, Benefits, FeaturedSkills, HowItWorks,
                      PlaybooksSection, PricingSection, FAQSection
    skills/          SkillCard, SkillDetailPanel/Content, CategoryNav
    workflow/        WorkflowRunner (schema-driven step engine), QuestionField, ResultScreen
    auth/            RequireAuth, DemoAuthNotice
    brand/           (brand wizard lives in pages/BrandWizardPage.tsx; step content is inline —
                      the fields are fixed, not dynamic, so a schema layer would be overhead)
  pages/             One file per route (Landing, SkillsLibrary, SkillDetail, Workflow, Dashboard,
                      Login, Signup, ForgotPassword, BrandWizard, Checkout, NotFound)
```

The skill catalog (`src/data/skills.ts`) is built once, at module load, from
`rawCatalog.ts` (the original slugs/categories/descriptions) plus curated
overrides for names, and per-category defaults for output tabs, example
input/output, and question steps. Four flagship skills (Listing
Description Builder, Just Listed Campaign, New Lead Follow-Up Sequence,
Difficult Conversation Coach) get a hand-built multi-step workflow and
output-tab set matching the brief exactly; every other skill gets a
shared one-step generic workflow generated from the same schema types —
so the workflow *engine* (`WorkflowRunner`, `QuestionField`, `ResultScreen`)
never special-cases a skill; it only reads `Skill.steps` /
`Skill.outputTabs`.

## What's mock vs real

- **Generation** (`services/generationService.ts`): template-based, not a
  live model. Isolated behind one function (`generateForSkill`) with a
  documented swap-in point for a real backend call.
- **Auth** (`services/authService.ts`): accepts any email, stores an
  unencrypted session in `localStorage`. Explicitly commented as
  demo-only, not production-secure, with the swap-in points for a real
  provider called out.
- **Payments** (`services/paymentService.ts`): `startCheckout` always
  throws `CheckoutNotConfiguredError` — the UI shows a clear "not
  connected" state rather than faking a successful purchase.
- **Brand profile** (`store/brandStore.ts`): persisted to `localStorage`
  via zustand's `persist` middleware, commented as prototype-only.

None of this pretends to be more real than it is — see "Backend
integrations still required" below.

## Testing performed this session

- `tsc -b` (project-wide type check) — clean.
- `vite build` — production build succeeds.
- `oxlint` — clean (two harmless fast-refresh warnings only).
- Headless-browser smoke tests (Playwright against the dev server, not
  committed to the repo) covering: every route loads with zero console/page
  errors; full signup → brand wizard → dashboard flow; favoriting a skill
  end to end; all four flagship guided workflows completed start to finish
  with a real result screen; copy/shorten/regenerate/persuasive result
  actions; playbook modal + Start Playbook; FAQ accordion; category
  filtering; checkout's "not connected" state; and no horizontal overflow
  at 1440/1024/768/390/320px.

One real bug was caught and fixed this way: a zustand selector
(`recentSkillSlugs`) was computing and returning a brand-new array on
every call, which broke `useSyncExternalStore`'s snapshot-stability
contract and caused a render loop on the Skills Library page. Fixed by
moving that computation to a plain function (`lib/library.ts`) called via
`useMemo` in the consuming components instead of being a store method
invoked directly as a selector.

## Backend integrations still required for production

1. **Authentication** — replace `src/services/authService.ts` with a real
   provider (Supabase Auth, Auth0, Clerk, Firebase Auth, or a custom
   server with hashed passwords + server sessions/JWTs). Function
   signatures (`signUp`, `signIn`, `signOut`, `getCurrentUser`,
   `updateAccountType`) are the contract to preserve.
2. **AI generation** — replace `generateForSkill`/`regenerate` in
   `src/services/generationService.ts` with a call to your own server
   route (e.g. `POST /api/generate`), which in turn calls an LLM
   provider. Never call a model provider directly from the client with a
   secret key.
3. **Payments** — implement the Stripe (or other) integration described
   in `src/services/paymentService.ts`: a server endpoint that creates a
   Checkout Session/Subscription, called from `startCheckout`.
4. **Brand profile & generation persistence** — `store/brandStore.ts` and
   `store/libraryStore.ts` currently persist to `localStorage`. Replace
   with real database tables (`brand_profiles`, `generations`) keyed by
   authenticated user id once real auth exists.
5. **Deployment routing** — this is a client-side-routed SPA. A
   `public/_redirects` (Netlify) and `vercel.json` rewrite are included;
   any other static host needs an equivalent "serve index.html for all
   paths" rule or deep links (e.g. `/skills/listing-description-writer`)
   will 404 on refresh.

## Known scope trade-offs

- Only the 4 flagship skills specified in the brief have a bespoke,
  fully-tailored multi-step workflow and output set. The remaining ~65
  skills use one shared generic one-step workflow (context, key details,
  tone → a draft + a short version) rather than 65 hand-authored
  question sets. This was a deliberate scope call to keep the workflow
  *engine* generic and reusable rather than special-casing every skill;
  extending any additional skill to a full custom workflow only requires
  adding entries to `CUSTOM_STEPS` / `CUSTOM_OUTPUT_TABS` in
  `src/data/skills.ts`.
- "Start Playbook" begins the first skill in that playbook's sequence
  rather than running a dedicated multi-skill orchestrator — there is no
  playbook-level runner yet.
- Testimonials, "New skills" on the dashboard, and "Recommended for you"
  are clearly-labeled demonstrative/placeholder data, per the brief's
  instruction not to fabricate specific customer claims or production
  numbers.
