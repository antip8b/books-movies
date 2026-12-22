# Books and Films Tracker

A personal tracker for books I read and films I watched. One owner (me), login required to change data. Anyone can view the lists read-only. A small read-only JSON API is included. This is a learning project: I am a non-developer learning SDLC, Git and working with AI, so explain things simply.

## Stack
- Next.js (App Router) with TypeScript, Tailwind CSS
- Supabase: Postgres database and email/password auth
- Vercel for hosting, GitHub for source control
- Windows, PowerShell. Project folder: C:\dev\books-films-tracker

## Product rules
- Two separate tables and pages: `books` and `films`.
- Fields: id, user_id, title, author (books) or director (films), status (planned, in_progress, done), rating (1 to 3 stars, optional), finished_on, notes, created_at.
- Logged-out visitors can only read. No edit, add or delete controls for them.
- Sign-up is disabled. Only the owner can insert, update or delete.
- Row-level security: everyone can select, only the owner can write.
- Read-only API: GET /api/books, /api/books/{id}, /api/films, /api/films/{id}. Optional ?status= filter. Return JSON, 404 for a missing id.

## How you must work
- I give you one GitHub issue at a time. Change only what that issue needs. Do not refactor unrelated code.
- Before coding, list the files you will change and why, then wait for my OK.
- Do NOT run git commands (add, commit, push, merge, branch). I do all Git myself.
- Do not install new packages without asking and explaining why.
- Never put keys or secrets in code. Secrets live in .env.local only, which is never committed. Never use the Supabase secret or service_role key in the app.
- Never disable row-level security or login checks to make something work.
- After each change, explain in plain words what you changed, and tell me how to test it in the browser.
- When something fails, ask me for the exact error message rather than guessing.

## Conventions
- Branches: feature/..., fix/..., chore/...
- Commits: present tense, short, say why. Example: "Add books list page (closes #4)".
- Keep database SQL in the migrations/ folder.
- Keep code simple and commented where it is not obvious. Prefer clarity over cleverness.