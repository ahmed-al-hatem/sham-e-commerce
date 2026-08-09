insert into public.p1_m4_rehearsal (seed_key, seed_value)
values ('workflow', 'verified')
on conflict (seed_key) do update
set seed_value = excluded.seed_value;
