# Project memory

## Product intent & audience

- Landing page targeting psychologists acquired via Yandex Direct search ads; conversion goal is signing up for a free promotion review («бесплатный разбор»).
- All CTA buttons lead to the existing free-review consultation request form (Supabase submission + Telegram notification + Yandex Metrika + thank-you page — kept unchanged).
- Owner persona shown on page: Олег Разбойников, «маркетолог для психологов»; headline promise: help psychologists get 10 long-term-therapy clients in 30 days.

## Brand personality & voice

- Minimalist, concise, businesslike; short meaningful blocks, no fluff.
- Copy driven by user-supplied wording; no inventing testimonials, numbers, or extra content beyond the agreed section structure.

## Visual design & UX direction

- Modern, minimalist, airy: readable fonts, generous whitespace, compact cards. Mobile-first responsiveness required.
- Brand green is the accent color; site logo is a flat, minimalist green brain icon in a circular badge in the header (replaced the former lotus icon; old logo file removed).
- Structure: hero (headline, one-line benefits phrase, photo without name caption; name/role in site header) → help block with exactly 4 cards → two acquisition-variant cards → results block → free-review CTA → FAQ accordion (collapsed by default) → compact footer with name, contacts, legal docs.
- Results block is titled «Отзывы психологов о работе со мной» (renamed by user; former «Результаты работы с психологами» and stat cards «За первые 14 дней» / «За 30 дней» removed). Block now contains only the three video testimonial cards, no intermediate subheading.
- Testimonial cards: each pairs a YouTube Shorts embed with a button to that psychologist's Instagram profile. Cover with play button; video plays only on click (never autoplay).
- Testimonials layout: 3 in a row on desktop; on mobile a horizontal swipe carousel — card ≈80% of screen width so the next card peeks from the right, scroll-snap to card edges, hidden scrollbar.
- Testimonial order and names (fixed by user): 1 — Екатерина, 2 — Камила, 3 — Айгуль; names shown as captions under videos.
- Instagram buttons are white with an Instagram icon.
- Help cards use numbered badges 1–4 (green square chip style); grid 2×2 on desktop, stacked on mobile.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it.
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Earlier removals (pain-points block, «Почему продвижение…» block, results stat cards) applied with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Video embeds use user-supplied YouTube Shorts URLs; video → Instagram mapping is fixed by user and must follow the Екатерина → Камила → Айгуль order.
- Brain logo icon was AI-generated to match the site's flat, minimalist style in brand green; header layout/size unchanged.
- Hard-refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Assumes existing Supabase connection settings remain valid; keep config present before server start to avoid a blank-page module-load crash.
- Instagram link for video 2 includes extra query parameters (`srtk=…`) as supplied by user — kept as-is; may be worth confirming whether the clean profile URL is intended.
- Brain logo shade/style (lighter green, more schematic drawing) not yet confirmed by user — awaiting feedback after preview.