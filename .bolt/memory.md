# Project memory

## Product intent & audience

- **Cramkit**: study app that generates "study packs" from user input; Next.js app in `components/study/` (e.g. `study-app.tsx`).
- Monetization model: freemium — 2 free study pack generations per visitor (browser localStorage), then a paywall modal on the 3rd attempt. Pro tier is **Cramkit Pro at $9/month** (checkout not yet implemented).
- Failed generations do not consume the free quota; only successful ones count.
- Audience is students; app supports handwritten notes input, multiple subjects/exams, cross-device use, and PDF export/print of cheat sheets (per FAQ content).

## Brand personality & voice

- Friendly, encouraging tone in paywall copy (e.g. "keep going" option to dismiss, upgrade benefits listed).
- Upgrade CTA framed as a benefit card ("Cramkit Pro") rather than a hard block.
- Marketing content (e.g. FAQ) is helpful, student-oriented, and factually consistent with actual app behavior.

## Visual design & UX direction

- App uses a **dark glassmorphism** aesthetic with an **indigo-violet brand gradient**; new components (PricingModal, FAQ section) follow these conventions — frosted glass panels, gradient accent borders.
- Paywall UX: modal replaces the generation action on the 3rd attempt, shows remaining free packs, dismissible, includes a Pro pricing card.
- Accordion/FAQ pattern: smooth expand/collapse animation, rotating chevron, open item's border tinted with brand accent; one item open at a time, first open by default. Reuse for future collapsible content.
- FAQ section lives at the bottom of the main page, above the footer/modal layer.

## Decisions, constraints & rationale

- `components/study/pricing-modal.tsx` was empty; built from scratch and wired into `study-app.tsx`.
- Free-generation counter persisted in **localStorage** (per-browser, no auth/backend tracking).
- "Upgrade to Pro" button currently only closes the modal — payments are not set up yet.
- Study packs include a print button enabling PDF export (referenced in FAQ answer).

## Open questions & assumptions

- Real checkout (e.g. Stripe) not implemented; pending user decision.
- Free-tier limit is trivially bypassable (localStorage); assume acceptable for now, may need server-side enforcement later.
- Privacy and PDF-export FAQ answers describe intended behavior — verify actual upload storage/privacy handling matches.