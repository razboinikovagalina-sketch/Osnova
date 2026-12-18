# Project memory

## Product intent & audience

- App includes a consultation request form that saves submissions to a database (Supabase) and sends notifications.

## Brand personality & voice

- No distinct brand voice inferred yet.

## Visual design & UX direction

- No specific visual direction inferred yet.

## Decisions, constraints & rationale

- Stack: Vite + React.
- Uses Supabase as backend; client is initialized at app startup from environment/connection settings.
- Supabase connection settings live in a dedicated config file and must be present before the preview server starts; otherwise a blank-page crash occurs (empty URL throws at module load).
- Resolved startup crash by ensuring connection values load before server start and verifying with a production build.

## Open questions & assumptions

- Assumes Supabase connection settings remain valid and available at build/server start; if the preview restarts without them, the blank-page crash may recur.
- Hard-refresh guidance may be needed if stale preview state persists after server restarts.