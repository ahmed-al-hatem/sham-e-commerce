create table public.p1_m4_rehearsal (
  seed_key text primary key,
  seed_value text not null
);

alter table public.p1_m4_rehearsal enable row level security;

revoke all on table public.p1_m4_rehearsal
from public, anon, authenticated;
