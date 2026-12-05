# Roadmap

- [x] Stage 1: Global navigation shell (sidebar + mobile tab bar) around the signed-in Translator
- [x] Stage 2: Profile page (/profile) inside the shell, reusing existing account/plan/usage features
- [x] Stage 2: Videos page (/videos) inside the shell — private per-user video library (uploads up to 200 MB, play/download/delete) with "Save to my Videos" in Studio (dubbing incl. original-footage, voice-over, podcast, coach)
- [ ] Stage 2: Messages page (/messages) — private one-to-one text inbox, started by email, with participant-only access


- [x] Studio: original-footage voice dub export with timing and browser errors

- [x] Studio: editable AI podcast scripts with input validation
- [x] Admin: private Studio generation metadata and daily/user totals
- [x] Verify real browser video rendering, real gateway script output, and regression tests
- [ ] Verify signed-in Studio production and Admin readback (blocked: remixed project has no auth users)

- [x] EFT monetization: plans/limits (server-enforced), upgrade screen, admin dashboard, expiry banner, privacy page
- [ ] Admin to fill in banking details + WhatsApp number in Admin → Settings (needs user input)
- [x] Public website: feature overview, plans, FAQ, working app links, desktop/mobile and signed-in tool-entry verification
- [x] Voice Style feature: one shared Voice Selector (voice + style) on every speaking screen, one global setting, style-aware TTS pipeline, Sing It delivery hints, fallback for unsupported languages
- [ ] Verify signed-in screens after Voice Style rollout (blocked: no registered auth users yet in this remixed project)
- [x] Optional Live Interpreter in Duplex Talk: preserve normal translation, Pro/admin checks, language selection, Stop/Mute, captions/export, mobile layout
- [ ] Verify audible Live Interpreter exchanges and final usage (blocked: available test account is Free; sandbox microphone networking also times out)
- [ ] Prepaid credit wallet: ledger, EFT top-ups (TymeBank, admin-verified), metering + refunds, Credits page, admin tools
- [ ] Owner: set credit pack prices/credits and per-action rates, then publish packs (needs owner input)

## Commercial production upgrade
- [ ] Audit and close anonymous execution on public database functions; verify signed-in workflows remain intact
- [ ] Centralize AI metering, abuse throttles, bounded inputs/durations, reservations and failure refunds without changing current Free/Pro entitlements or introducing unapproved credit rates
- [ ] Add PayFast and PayPal sandbox checkout, verified notifications/capture, idempotency, subscription lifecycle and payment administration; keep live payments disabled until credentials and prices are approved
- [ ] Improve password recovery, email verification, account/profile management and deletion requests (profile scope awaiting owner answer)
- [ ] Complete privacy notice and draft Terms; publish only owner-confirmed contact/company details and flag legal review
- [ ] Improve the existing marketing, registration and upgrade journeys without fake claims or unapproved prices
- [ ] Expand admin reporting and management while preserving existing administrator checks
- [ ] Verify desktop/mobile flows and record platform/browser limitations; production activation remains blocked on credentials, owner approvals and device checks
