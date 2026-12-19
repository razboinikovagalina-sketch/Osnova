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
- Brand green is the accent color; site logo is a flat, minimalist green brain icon in a circular badge in the header.
- Structure: hero (headline, one-line benefits phrase, photo without name caption; name/role in site header) → help block with exactly 4 cards → two acquisition-variant cards → results block → free-review CTA → FAQ accordion (collapsed by default) → compact footer with name, contacts, legal docs.
- Results block is titled «Отзывы психологов о работе со мной» and contains only the three video testimonial cards, no subheading.
- Testimonial cards: video embed + button to that psychologist's Instagram profile; video plays only on click (never autoplay). No name captions under videos.
- Custom photo covers for all three testimonials: 1 — Екатерина (`Screenshot_3.png`), 2 — Камила (optimized WebP, vertical composition), 3 — Айгуль (optimized WebP). Order fixed: Екатерина → Камила → Айгуль.
- Instagram buttons on testimonial cards are white with an Instagram icon; header Instagram button was replaced by MAX.
- Help cards use numbered badges 1–4 (green square chip style); grid 2×2 on desktop, stacked on mobile.
- CTA block pricing line shows a struck-through «100$» with «бесплатно» next to it (decoy-price pattern).
- Header messaging buttons: two round buttons with icon + text label («MAX» and «Telegram»), originally mobile-only; per latest request now also shown on desktop. Footer contains the same two buttons (no duplication).
- Telegram opens dialog with `razboinikov`.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it.
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Earlier removals (pain-points block, «Почему продвижение…» block, results stat cards, testimonial name captions) applied with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Video → Instagram mapping is fixed (Екатерина → Камила → Айгуль).
- Image assets: environment lacks `python` (only `python3`, no image library); optimization pattern: keep source unmodified, produce optimized WebP copy (~20–28 KB).
- Brain logo icon was AI-generated to match the site's flat, minimalist style in brand green; header layout/size unchanged.
- Header MAX link supplied by user, kept as-is.
- Hard-refresh may be needed if stale preview state persists after server restarts — relevant when users report old images still showing.

## Open questions & assumptions

- Assumes existing Supabase connection settings remain valid; keep config present before server start to avoid a blank-page module-load crash.
- Instagram link for testimonial video 2 includes extra query parameters (`srtk=…`) as supplied — kept as-is; may be worth confirming whether the clean profile URL is intended.
- Whether header button style/label formatting on desktop matches user's expectation after extending MAX/Telegram buttons beyond mobile is unconfirmed — awaiting feedback.
- Brain logo shade/style not yet explicitly confirmed by user — awaiting feedback.