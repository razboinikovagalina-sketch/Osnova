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
- Anchor links (8, for Yandex Direct): `#reviews`, `#services` (hero), `#consultation` and `#budget` (CTA block), `#faq`, `#method` («Почему психологу стоит работать со мной»), `#start` («Откуда будут приходить клиенты»), `#first-clients` (specific FAQ question). Scroll offset accounts for fixed header; deep links open with the target FAQ question auto-expanded and others collapsed. No new visible UI added.
- Anchor fix (in progress): on direct navigation the browser scrolls to the anchor before React renders, landing at the top. Added programmatic scroll-to-anchor after load/render so all 8 deep links resolve correctly.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it. Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes (notification text content edits are allowed).
- Telegram notification: function published and working; a real lead confirmed delivery. Notification format: источник, имя, телефон, способ связи, комментарий, дата, страница. Current values: source «1.0 Помогу набрать 10 клиентов за 30 дней», page `https://razboynikov-marketing.ru`; both updated per user and deployed.
- Form handler checks notification send result instead of always redirecting to the thank-you page.
- Yandex Metrika: counter replaced on main and thank-you pages — old counter (115056069) swapped for user-supplied counter 115210602 (webvisor, clickmap, accurateTrackBounce, trackLinks). Build passed.
- Site domain: `razboynikov-marketing.ru`; full anchor URLs delivered to user as a ready list for Yandex Direct ads.
- Anchor work must not alter design, texts, structure, block placement, forms, or counters — enforced and respected.
- Earlier removals (pain-points block, «Почему продвижение…» block, results stat cards, testimonial name captions) applied with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Image optimization pattern: environment lacks `python`/image libs; keep source unmodified, produce optimized WebP copies (~20–28 KB).
- Brain logo icon was AI-generated to match flat, minimalist brand-green style; header layout/size unchanged.
- Header MAX link supplied by user, kept as-is.
- Hard refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Assumes existing Supabase connection settings remain valid (keep config present before server start to avoid a blank-page module-load crash).
- Old Metrika counter (115056069) fully replaced by 115210602 — assume old ID no longer needed anywhere.
- `#budget` points to the CTA block («бюджет звонка» question) — no dedicated pricing block exists; mapping not yet explicitly confirmed by user.
- Instagram link for testimonial video 2 includes extra query params (`srtk=…`) as supplied — may confirm whether a clean profile URL is intended.
- Desktop styling of header MAX/Telegram buttons not yet confirmed by user.
- Brain logo shade/style not yet explicitly confirmed by user.
- Anchor scroll fix: user has not yet confirmed in preview that all deep links land correctly after hard refresh; live-environment behavior and Yandex Direct ad acceptance still unconfirmed.