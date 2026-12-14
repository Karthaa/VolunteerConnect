# Legacy files (March 2026)

The first version of the repository, kept for reference. Nothing here is used by the current app.

- `pages/`, `package.json`, `tsconfig.json`, `next.config.js`: the original Next.js Pages Router placeholder.
- `types.ts`: original type definitions for the five-module concept.
- `001_initial_schema.mysql-draft.sql`: the first schema draft. It uses MySQL syntax (`ON UPDATE CURRENT_TIMESTAMP`) and integer IDs compared with `auth.uid()` UUIDs, so it does not run on PostgreSQL. Replaced by `supabase/migrations/`.
- `VolunteerConnect_Patent_Application.docx`: the provisional patent specification draft. See `docs/research/03-rnd-and-patentability.md` before relying on it.
