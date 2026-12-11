# Project memory

## Product intent & audience

- **Cramkit**: study app that generates "study packs" from user input; Next.js app in `components/study/` (e.g. `study-app.tsx`).
- Monetization model: freemium — 2 free study pack generations per visitor (browser localStorage), then a paywall modal on the 3rd attempt. Pro tier is **Cramkit Pro at $9/month** (checkout not yet implemented).
- Failed generations do not consume the free quota; only successful ones count.

## Brand personality & voice

- Friendly, encouraging tone in paywall copy (e.g. "keep going" option to dismiss, upgrade benefits listed).
- Upgrade CTA framed as a benefit card ("Cramkit Pro") rather than a hard block.

## Visual design & UX direction

- App uses a **glassmorphism** aesthetic with a **brand gradient**; new components (like `PricingModal`) should match these conventions.
- Paywall UX: modal replaces the generation action on the 3rd attempt, shows remaining free packs, dismissible, includes a Pro pricing card.

## Decisions, constraints & rationale

- `components/study/pricing-modal.tsx` was empty; it was built from scratch and wired into `study-app.tsx`.
- Free-generation counter persisted in **localStorage** (per-browser, no auth/backend tracking).
- "Upgrade to Pro" button currently only closes the modal — payments are not set up yet.

## Open questions & assumptions

- Real checkout (e.g. Stripe) not implemented; pending user decision.
- Free-tier limit is trivially bypassable (localStorage); assume acceptable for now, may need server-side enforcement later.