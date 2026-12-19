# Project memory

## Product intent & audience

- Landing page targeting psychologists acquired via Yandex Direct search ads; conversion goal is signing up for a free promotion review ("бесплатный разбор").
- All CTA buttons lead to the existing free-review consultation request form (Supabase submission + Telegram notification + Yandex Metrika + thank-you page — kept unchanged).
- Owner persona shown on page: Олег Разбойников, "маркетолог для психологов"; headline promise: help psychologists get 10 long-term-therapy clients in 30 days.

## Brand personality & voice

- Minimalist, concise, businesslike; short meaningful blocks, no fluff.
- Copy driven by user-supplied wording; no inventing testimonials, numbers, or extra content beyond the agreed section structure.

## Visual design & UX direction

- Modern, minimalist, airy: readable fonts, generous whitespace, compact cards.
- Structure: hero (headline, one-line benefits phrase instead of a list, photo **without name caption** — removed per user request; name/role still visible in site header) → pain-point block (no standalone "Узнаёте себя?" heading; user-supplied title + closing text) → why-promotion-fails → help block with exactly 4 icon cards → two acquisition-variant cards (with/without own resources) → results block (14/30-day outcomes; «Наша цель на 30 дней» / «10 новых клиентов в длительную терапию», number 10 highlighted in brand accent color) → free-review CTA → FAQ accordion (all answers collapsed by default) → compact footer with name, contacts, legal docs.
- Help cards grid: 2×2 on desktop, stacked on mobile.
- Mobile-first responsiveness required; verified desktop and mobile.
- Videos must never autoplay; play only on click.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend already integrated — never re-setup, provision, or reconnect it.
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Edits applied surgically (hero list → single phrase, second-block headings, help block rebuilt to 4 cards, 30-day goal emphasis, hero photo caption removed); type check and build passed; changes delivered in preview only, never auto-published.
- Hero uses the user-provided photo (`Screenshot_1.png`) in place of the earlier stock placeholder.
- Video testimonials section built with player slots but no video files yet — awaiting real assets from the user.
- Hard-refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Awaiting actual video testimonial files/links to fill the video section.
- Assumes existing Supabase connection settings remain valid; keep config present before server start to avoid a blank-page module-load crash (seen previously in a production build).