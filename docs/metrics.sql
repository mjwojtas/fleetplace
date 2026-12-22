-- Funnel report for the closed test. Run in the Supabase SQL editor (as the project owner).
-- Counts distinct visits that reached each step.

with v as (
  select visit_id,
    bool_or(name = 'intro_view') as intro,
    bool_or(name = 'interview_start') as started,
    bool_or(name = 'question_answered' and step = 1) as q1,
    bool_or(name = 'question_answered' and step = 2) as q2,
    bool_or(name = 'question_answered' and step = 3) as q3,
    bool_or(name = 'question_answered' and step = 4) as q4,
    bool_or(name = 'question_answered' and step = 5) as q5,
    bool_or(name = 'summary_view') as summary,
    bool_or(name = 'results_view') as results,
    bool_or(name = 'partner_click') as clicked
  from public.events
  group by visit_id
)
select
  count(*) filter (where intro) as "1. ekran startowy",
  count(*) filter (where started) as "2. start wywiadu",
  count(*) filter (where q1) as "pytanie 1",
  count(*) filter (where q2) as "pytanie 2",
  count(*) filter (where q3) as "pytanie 3",
  count(*) filter (where q4) as "pytanie 4",
  count(*) filter (where q5) as "pytanie 5",
  count(*) filter (where summary) as "podsumowanie",
  count(*) filter (where results) as "ranking",
  count(*) filter (where clicked) as "przejście do partnera"
from v;

-- Completion rate (finished interview / started) and click-through (clicked / saw ranking):
-- divide the columns above.
