# FUYA waiting list

FUYA is the money and feed advisor for livestock farmers. This Next.js app
collects early-access signups and stores them in Supabase.

## Supabase setup

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in
`.env.local` (the project already has these variable names in `.env`). The
publishable key is used only for inserts; row-level security limits the
anonymous database role to creating signup rows.

Run this SQL in the Supabase SQL Editor:

```sql
create table if not exists public.waitlist_signups (
	id uuid primary key default gen_random_uuid(),
	first_name text not null,
	last_name text not null,
	email_address text not null unique,
	created_at timestamptz not null default now()
);

alter table public.waitlist_signups enable row level security;
grant insert on table public.waitlist_signups to anon;

create policy "Allow public waitlist signups"
	on public.waitlist_signups
	for insert
	to anon
	with check (true);
```

The form submits to `/api/waitlist`, where input is validated before it is
inserted into `public.waitlist_signups`. Duplicate email addresses receive a
friendly response. Never put a Supabase secret or service-role key in a
`NEXT_PUBLIC_` variable.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
