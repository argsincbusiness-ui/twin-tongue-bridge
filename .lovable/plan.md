# Neural Duplex Lite production upgrade

## Baseline and completed groundwork
- Preserve the existing translation engine, accounts, rooms, Studio, Sing It, EFT, subscriptions and administrator tools; keep schema changes additive.
- The existing Drizzle history is consistent (seven applied entries); `drizzle/schema.ts` stays as the generated blank placeholder.
- Baseline automated checks passed: 107 tests across 12 files.
- Applied an additive database permission fix: anonymous visitors can no longer execute public functions. Live verification returned 0 of 20 public functions executable by `anon`, while all 20 remain executable by `authenticated` and `service_role`.

## 1. Close the remaining security findings
- Restrict `is_pro`, `has_active_access`, `has_role` and `is_room_member` to the caller's own identity, with admin-only exceptions only where existing workflows require them; remove client execution from trigger-only helpers.
- Replace six-character `Math.random()` conference codes with longer cryptographically random codes; continue accepting existing room codes.
- Authenticate the Live Interpreter socket before accepting or allocating relay state; preserve `app.start` authorization, current Pro/admin access checks, immediate media cleanup, and stop active sessions promptly after suspension.
- Validate language, style and format inputs against the app's supported values before they enter translation, coaching, speech, podcast, song or MCP prompts.
- Replace long-lived payment-proof bearer links with an admin-checked read path or the shortest practical lifetime.
- Add focused tests and re-run the database security scan/linter; retain any authenticated-only warnings required for existing, server-checked RPC workflows and explain them.

## 2. Add central AI usage and cost protection
- Preserve the current Free allowance and Pro entitlements; meter every server AI operation (translation, photo, coach, songs, TTS, transcription, dubbing, podcast and Live Interpreter) in a private, immutable usage ledger.
- Add atomic reservations, idempotency, settle/refund-on-failure behavior, request bounds, duration limits and server-side per-user abuse throttles; never rely on client counters.
- Surface per-user/per-day usage and provider cost only when the provider supplies usable data; keep script contents out of logs.
- Add configurable rates and wallet accounting without setting prices, deducting paid credits, or publishing credit packs until the owner approves the rate schedule.

## 3. Add sandbox payment providers and payment administration
- Keep EFT operational and unchanged. Add PayFast checkout and ITN verification (signature, amount, reference, duplicate protection) and PayPal Orders creation/capture/refund verification, each using idempotent payment records.
- Activate subscriptions only after verified provider notifications/captures; manage expiry and pending/successful/failed/cancelled/refunded states in the existing admin workflow.
- Start in test/sandbox mode only; do not activate live payments or publish prices until merchant credentials and prices are explicitly approved.
- PayPal's connector is listed, but no project connection is available and the current workspace role cannot open a connection card. PayFast has no App connector; credentials must be requested securely after callback infrastructure is ready.

## 4. Improve accounts and customer protection
- Add forgot/reset password, verification resend, clearer sign-in errors, secure logout/session expiry handling, account deletion requests and profile management without weakening email verification or administrator checks.
- Profile scope is confirmed: reuse the existing email and display-name fields; add no new profile fields.

## 5. Finish privacy/legal information and the existing website
- Expand the Privacy notice and add a Terms page covering collection, AI providers, retention, transfers, rights, deletion, security, subscriptions, cancellation/refunds and privacy contact.
- Do not invent company registration, address, Information Officer, contact or legal claims; publish only owner-confirmed details and mark drafts for South African legal review.
- Improve the existing branded pages, mobile navigation, FAQ, registration and upgrade prompts without fake testimonials, unsupported claims or changed prices.

## 6. Expand the administrator control centre
- Add secure reporting for users/subscriptions, payments/refunds, AI usage, configured credit balances/limits, provider status and audit events, with role checks and private rows.
- Show estimated AI operating costs only where provider data is available; preserve the existing admin safeguards.

## 7. Verification and release gates
- Run relevant automated tests and let the project harness validate the production build after edits; exercise real signed-in flows, sandbox payment callbacks, duplicate notifications, Free/Pro limits and Admin readback.
- Check desktop, tablet and phone layouts in browser previews; report speech-recognition/browser limitations and leave Android/iPhone physical-device checks as manual when unavailable.
- Do not publish or call the app production-ready until credentials, owner approvals, payment sandbox tests, authentication, existing feature regression checks and device verification are complete.

## Owner decisions and external blockers
- Credit rates: awaiting the approved per-action schedule; no paid-credit charges until confirmed.
- Privacy contact: awaiting the email or phone to list.
- PayFast merchant ID/key: request only after callback setup, through secure secrets.
- PayPal: a workspace admin must provide a connectable project connection before end-to-end payment tests.
- Legal/company details and final legal review remain owner-confirmed; real-device checks require manual testing.
