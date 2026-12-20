<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Database rules (SolveNCERT only) — VERY CAREFUL

The Supabase database holds real users' data. Treat it as production, always.

- **Be extremely judicious and careful.** Any database operation must touch ONLY the table/rows/columns concerned with the task. Never run broad `UPDATE`/`DELETE`/`INSERT` without a narrow `WHERE`/filter, and never touch `auth.users`, `profiles`, or any other table that is not the exact target of the task.
- **Nothing may happen to the users database** (accounts, profiles, emails, passwords, sessions, plans) unless the task is explicitly about it and the change is confirmed first. When unsure, stop and ask.
- Before any write: inspect first (`SELECT` with the same filter), state what will change, prefer a single guarded statement, and verify afterwards that only the intended rows changed (compare counts/checksums of other columns before and after).
- Never create test accounts with fake emails (see Testing rules). Test quiz/attempt-style features with the owner's real account and delete only the rows you created.
- Schema changes go through a migration file in `supabase/` and are applied deliberately, never by ad-hoc destructive SQL.

# Testing rules (SolveNCERT only)

These rules apply **only** to the SolveNCERT project.

- **NEVER sign up / create accounts with fake emails for testing.** Do not use testing, proxy, random, generated, or non-existent email addresses (e.g. `test@…`, `foo+test@…`, temp-mail domains). Every signup inserts a permanent non-existent user row into the Supabase `auth.users` database unnecessarily. Creating test accounts this way is forbidden.
- **To test a logged-in experience:** always use **Edge**, which is already logged in with the owner's real account (connected via the browse extension). Test logged-in flows there.
- **To test a guest (logged-out) experience:** use the built-in in-app browser, or any other browser/profile that has no session. Never sign in or sign up in it.
