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
- Custom photo covers now used for all three testimonials: 1 — Екатерина (`Screenshot_3.png`), 2 — Камила (optimized WebP, vertical composition), 3 — Айгуль (optimized WebP, previously YouTube thumbnail, fixed after user reported it hadn't changed).
- Testimonial order (fixed by user): 1 — Екатерина, 2 — Камила, 3 — Айгуль.
- Instagram buttons are white with an Instagram icon.
- Help cards use numbered badges 1–4 (green square chip style); grid 2×2 on desktop, stacked on mobile.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it.
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Earlier removals (pain-points block, «Почему продвижение…» block, results stat cards, testimonial name captions) applied with orphaned style cleanup; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`).
- Video → Instagram mapping is fixed (Екатерина → Камила → Айгуль).
- Image assets: environment lacks `python` (only `python3`, no image library) — custom covers are optimized via available utilities. Optimization pattern: source kept unmodified, WebP copy produced (Екатерина ~1.2 MB → ~28 KB; Камила ~1.7 MB → ~24 KB; Айгуль ~1.8 MB → ~20 KB).
- Brain logo icon was AI-generated to match the site's flat, minimalist style in brand green; header layout/size unchanged.
- Hard-refresh may be needed if stale preview state persists after server restarts — relevant when users report old images still showing.

## Open questions & assumptions

- Assumes existing Supabase connection settings remain valid; keep config present before server start to avoid a blank-page module-load crash.
- Instagram link for video 2 includes extra query parameters (`srtk=…`) as supplied by user — kept as-is; may be worth confirming whether the clean profile URL is intended.
- Brain logo shade/style (lighter green, more schematic drawing) not yet confirmed by user — awaiting feedback after preview.