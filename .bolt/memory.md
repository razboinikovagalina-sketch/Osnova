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
- Current structure: hero (headline, one-line benefits phrase, photo without name caption; name/role visible in site header) → help block with exactly 4 cards («Как я выстраиваю привлечение клиентов в длительную терапию») → two acquisition-variant cards (with/without own resources) → results block («Результаты работы с психологами») → free-review CTA → FAQ accordion (collapsed by default) → compact footer with name, contacts, legal docs.
- Results block now contains three video testimonial cards, each pairing a YouTube Shorts embed with a button linking to that psychologist's Instagram profile. Cards show a cover with play button; video plays only on click (never autoplay).
- Video card layout: three in a row on desktop, stacked vertically on mobile; Instagram buttons are white with an Instagram icon.
- Help cards use numbered badges 1–4 (green square chip style reused from former icon plates) instead of icons, per user request; icon imports removed. Grid: 2×2 on desktop, stacked on mobile.
- Mobile-first responsiveness required.
- The previously empty video-player-slot section is now filled with real YouTube Shorts links supplied by the user — no longer awaiting video assets.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it.
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Section removals (pain-points block and «Почему продвижение…» block) applied earlier with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Video embeds use user-supplied YouTube Shorts URLs; each is paired 1:1 with its Instagram link — mapping (video → Instagram) is fixed by user and should not be reordered.
- Hard-refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Assumes existing Supabase connection settings remain valid; keep config present before server start to avoid a blank-page module-load crash.
- Instagram link for video 2 includes extra query parameters (`srtk=…`) as supplied by user — kept as-is; may be worth confirming whether the clean profile URL is intended.