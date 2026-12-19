# Project memory

## Product intent & audience

- Landing page targeting psychologists acquired via Yandex Direct search ads; conversion goal is signing up for a free promotion review («бесплатный разбор»).
- All CTA buttons lead to the existing free-review consultation request form (Supabase submission + Telegram notification + Yandex Metrika + thank-you page — kept unchanged).
- Owner persona shown on page: Олег Разбойников, «маркетолог для психологов»; headline promise: help psychologists get 10 long-term-therapy clients in 30 days.

## Brand personality & voice

- Minimalist, concise, businesslike; short meaningful blocks, no fluff.
- Copy driven by user-supplied wording; no inventing testimonials, numbers, or extra content beyond the agreed section structure.

## Visual design & UX direction

- Modern, minimalist, airy: readable fonts, generous whitespace, compact cards.
- Current structure: hero (headline, one-line benefits phrase, photo without name caption; name/role visible in site header) → help block with exactly 4 cards («Как я выстраиваю привлечение клиентов в длительную терапию») → two acquisition-variant cards (with/without own resources) → results block (14/30-day outcomes; number 10 highlighted in brand accent color) → free-review CTA → FAQ accordion (collapsed by default) → compact footer with name, contacts, legal docs.
- Help cards use numbered badges 1–4 (green square chip style reused from former icon plates) instead of icons, per user request; icon imports removed.
- Help cards grid: 2×2 on desktop, stacked on mobile.
- Mobile-first responsiveness required; verified desktop and mobile.
- Videos must never autoplay; play only on click.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it.
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Section removals (pain-points block and «Почему продвижение…» block) applied earlier with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Video testimonials section built with player slots but no video files yet — awaiting real assets from the user.
- Hard-refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Awaiting actual video testimonial files/links to fill the video section.
- Assumes existing Supabase connection settings remain valid; keep config present before server start to avoid a blank-page module-load crash.