# Morpheus

Jungian dream analysis app built with Next.js App Router, Google Gemini, and Supabase.

## 1) Install

```bash
npm install
```

## 2) Configure environment

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `GEMINI_API_KEY`
- `GEMINI_MODEL` (optional, defaults to `gemini-2.5-flash`)

## 3) Create Supabase schema

Run all SQL blocks from `../docs/SCHEMA.md` in Supabase SQL Editor.

Optional for Auth:
- Run `./supabase/optional_profiles.sql` to create `profiles` + auth trigger.
- The API already auto-attaches `user_id` when a signed-in user exists.

## 4) Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Routes

- `/` SaaS-style landing page
- `/chat` main chat experience (styled to match `docs/index.html`)
- `/history` saved dreams
- `/api/analyze` Gemini analysis endpoint
- `/api/dreams` list/save dreams
- `/api/dreams/[id]` fetch/delete one dream

## Notes

- Without Auth: app uses local `session_id`.
- With Auth: app stores `user_id` and scopes history to that user automatically.
