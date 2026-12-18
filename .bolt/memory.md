# Project memory

## Product intent & audience

- Landing page targeting psychologists acquired via Yandex Direct search ads; conversion goal is signing up for a free promotion review ("бесплатный разбор").
- All CTA buttons lead to the existing free-review consultation request form (Supabase submission + Telegram notification + Yandex Metrika + thank-you page — kept unchanged).
- Owner persona shown on page: Олег Разбойников, "маркетолог для психологов"; headline promise: help psychologists get 10 long-term-therapy clients in 30 days.

## Brand personality & voice

- Minimalist, concise, businesslike; short meaningful blocks, no fluff.
- All page copy is fixed by the approved spec — no inventing testimonials, numbers, or extra text; no new content blocks beyond the 8-section structure + footer.

## Visual design & UX direction

- Modern, minimalist, airy: readable fonts, generous whitespace, compact cards.
- Structure: hero (headline, subtitle, photo with name caption — no separate "about" block) → pain-point cards ("Узнаёте себя?") → why-promotion-fails → help cards with icons → two acquisition-variant cards (with/without own resources) → results block (14/30-day outcomes, visual emphasis on numbers) → free-review CTA → FAQ accordion (all answers collapsed by default) → compact footer with name, contacts, legal docs.
- Mobile-first responsiveness required; verified desktop and mobile.
- Videos must never autoplay; play only on click.

## Decisions, constraints & rationale

- Stack: Vite + React; Supabase backend, client initialized at startup from a dedicated config file. Connection settings must be present before server start or a blank-page module-load crash occurs (verified via production build).
- Existing integrations, DB, analytics, and form submission mechanism are off-limits for changes.
- Page fully rebuilt from the approved 8-block spec; changes delivered in preview only, never auto-published.
- Used a stock placeholder portrait for Олег since the project lacks his photo; video testimonials section built with player slots but no video files yet — awaiting real assets from the user.
- Hard-refresh may be needed if stale preview state persists after server restarts.

## Open questions & assumptions

- Awaiting real photo of Олег to replace the placeholder portrait.
- Awaiting actual video testimonial files/links to fill the video section.
- Assumes Supabase connection settings stay valid at build/server start; the blank-page crash may recur if they're missing.