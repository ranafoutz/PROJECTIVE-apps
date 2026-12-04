-- Table de config partagée du lanceur (une seule ligne, id = 1)
create table if not exists public.lanceur_config (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.lanceur_config enable row level security;
-- Lecture et écriture ouvertes à la clé publique (outil interne : quiconque a le site peut modifier)
create policy "lecture publique" on public.lanceur_config for select to anon, authenticated using (true);
create policy "ajout public" on public.lanceur_config for insert to anon, authenticated with check (id = 1);
create policy "maj publique" on public.lanceur_config for update to anon, authenticated using (true) with check (id = 1);
grant select, insert, update on public.lanceur_config to anon, authenticated;
grant all on public.lanceur_config to service_role;
