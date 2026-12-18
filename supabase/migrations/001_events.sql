-- Anonymous funnel events (SPEC.md, "Metryki"). No personal data: no IP, no user agent, no cookies.
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (name in (
    'intro_view', 'interview_start', 'question_answered', 'summary_view',
    'results_view', 'partner_click', 'start_guide_view'
  )),
  visit_id text not null check (visit_id ~ '^[a-z0-9-]{1,80}$'),
  step smallint check (step between 1 and 5),
  city text check (city in ('warszawa', 'krakow', 'trojmiasto')),
  offer_id text check (offer_id ~ '^[a-z0-9-]{1,80}$'),
  lang text check (lang in ('pl', 'uk', 'en'))
);

-- Row Level Security: the public (anon) key may only insert. Nobody can read events with it.
alter table public.events enable row level security;

drop policy if exists "anon can insert events" on public.events;
create policy "anon can insert events" on public.events
  for insert to anon
  with check (true);
