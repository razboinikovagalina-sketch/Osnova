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
- Results block titled «Отзывы психологов о работе со мной»; only three video testimonial cards, no subheading.
- Testimonial cards: video embed + button to that psychologist's Instagram profile; video plays only on click (never autoplay). No name captions under videos.
- Custom photo covers for all three testimonials: 1 — Екатерина (`Screenshot_3.png`), 2 — Камила (optimized WebP, vertical), 3 — Айгуль (optimized WebP). Order fixed: Екатерина → Камила → Айгуль.
- Instagram buttons on testimonial cards are white with an Instagram icon; header Instagram button replaced by MAX.
- Help cards use numbered badges 1–4 (green square chip style); grid 2×2 on desktop, stacked on mobile.
- CTA block pricing line shows struck-through «100$» with «бесплатно» (decoy-price pattern).
- Header messaging buttons: two round icon+label buttons («MAX» and «Telegram»), shown on mobile and desktop; footer contains the same two buttons. Telegram opens dialog with `razboinikov`.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it. Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Telegram notifications from the form are being wired up: bot token exists on the server; the Telegram function exists in the project but is not yet published, and the destination chat is not configured. Waiting on the user for the numeric Telegram chat ID; no secrets stored in memory.
- Earlier removals (pain-points block, «Почему продвижение…» block, results stat cards, testimonial name captions) applied with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Image optimization pattern: environment lacks `python`/image libs; keep source unmodified, produce optimized WebP copies (~20–28 KB).
- Brain logo icon was AI-generated to match flat, minimalist brand-green style; header layout/size unchanged.
- Header MAX link supplied by user, kept as-is.
- Hard refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Telegram notifications blocked pending the numeric chat ID from the user; after receiving it, publish the function and verify delivery. Assumes existing Supabase connection settings remain valid (keep config present before server start to avoid a blank-page module-load crash).
- Instagram link for testimonial video 2 includes extra query params (`srtk=…`) as supplied — may confirm whether a clean profile URL is intended.
- Desktop styling of header MAX/Telegram buttons not yet confirmed by user.
- Brain logo shade/style not yet explicitly confirmed by user.