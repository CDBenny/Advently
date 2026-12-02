# Advently

Advent calendars as a gift: sign in, fill 24 doors with messages, photos, videos or coupons, pick the day the first door opens, and send one link. Doors only open on their day. UI in RO, EN, DE, FR, ES, IT, PL.

## Stack

- Next.js 15 (App Router) + React 19 + Tailwind 4
- Supabase: Postgres for calendars, Auth (email + password), row level security
- Netlify for hosting (`netlify.toml`, `@netlify/plugin-nextjs`)

## Run locally

```bash
cp .env.example .env.local   # Supabase URL + publishable key
npm install
npm run dev
```

## How it works

- `supabase/migrations/0001_init.sql` holds the whole schema. The `calendars` table keeps the 24 doors as JSON; a trigger enforces size limits, 10 calendars per account and 5 new calendars per hour.
- Owners read and write their rows directly (RLS). Visitors get a calendar through the `public_calendar(slug, today)` function, which returns locked doors without their content, so nothing can be peeked at in the browser.
- Door *n* opens on `start_date + (n - 1)` days, judged in the calendar's own time zone (the creator's browser zone when the calendar was made).
- The owner can preview any date by adding `?today=YYYY-MM-DD` to the public link (the date picker at the bottom does this); for everyone else the parameter is ignored.

## Routes

| Path | What |
| --- | --- |
| `/{locale}` | landing |
| `/{locale}/login` | sign in / create account |
| `/{locale}/dashboard` | the user's calendars |
| `POST /{locale}/create` | new calendar, then redirect to the editor |
| `/{locale}/edit/{id}` | editor (autosaves) |
| `/{locale}/c/{slug}` | public calendar; `/c/demo` is a sample |
