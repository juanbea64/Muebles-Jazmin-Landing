-- =============================================================================
-- Muebles Jazmín · Configuración de Supabase
-- Ejecutar UNA VEZ en: Supabase Dashboard → SQL Editor → New query → Run
-- Es idempotente: se puede volver a ejecutar sin borrar datos.
-- Crea/ajusta tablas en inglés (projects, quotes), permisos, RLS y buckets.
-- =============================================================================

-- 1) TABLAS -------------------------------------------------------------------

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default '',
  location text not null default 'Bogotá',
  images jsonb not null default '[]'::jsonb,
  sketches jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published boolean not null default false
);

-- Columnas que podrían faltar si la tabla ya existía con una versión anterior
alter table public.projects add column if not exists title text;
alter table public.projects add column if not exists description text default '';
alter table public.projects add column if not exists category text default '';
alter table public.projects add column if not exists location text default 'Bogotá';
alter table public.projects add column if not exists images jsonb default '[]'::jsonb;
alter table public.projects add column if not exists sketches jsonb default '[]'::jsonb;
alter table public.projects add column if not exists created_at timestamptz default now();
alter table public.projects add column if not exists updated_at timestamptz default now();
alter table public.projects add column if not exists published boolean default false;

-- La categoría es texto libre, nunca un enum
alter table public.projects alter column category type text using category::text;

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text,
  customer_whatsapp text,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric not null default 0,
  tax numeric not null default 0,
  total numeric not null default 0,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  pdf_url text
);

alter table public.quotes add column if not exists customer_name text;
alter table public.quotes add column if not exists customer_email text;
alter table public.quotes add column if not exists customer_whatsapp text;
alter table public.quotes add column if not exists items jsonb default '[]'::jsonb;
alter table public.quotes add column if not exists subtotal numeric default 0;
alter table public.quotes add column if not exists tax numeric default 0;
alter table public.quotes add column if not exists total numeric default 0;
alter table public.quotes add column if not exists status text default 'draft';
alter table public.quotes add column if not exists created_at timestamptz default now();
alter table public.quotes add column if not exists pdf_url text;

-- Estado de cotización como texto con valores permitidos (compatible con insert de strings)
alter table public.quotes alter column status type text using status::text;
alter table public.quotes drop constraint if exists quotes_status_check;
alter table public.quotes
  add constraint quotes_status_check check (status in ('draft', 'sent', 'accepted', 'rejected'));

-- Defaults de UUID solo si la columna id es uuid (evita romper tablas con id bigint)
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'projects'
      and column_name = 'id' and data_type = 'uuid'
  ) then
    execute 'alter table public.projects alter column id set default gen_random_uuid()';
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'quotes'
      and column_name = 'id' and data_type = 'uuid'
  ) then
    execute 'alter table public.quotes alter column id set default gen_random_uuid()';
  end if;
end $$;

-- 2) PERMISOS -----------------------------------------------------------------

grant usage on schema public to anon, authenticated;

-- Público (anon): solo lectura de proyectos (las políticas RLS limitan a published = true)
grant select on public.projects to anon, authenticated;

-- Admin (authenticated): CRUD completo en ambas tablas
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.quotes to authenticated;

-- Secuencias (por si alguna tabla usa bigint/serial)
grant usage, select on all sequences in schema public to authenticated;

-- 3) ROW LEVEL SECURITY --------------------------------------------------------

alter table public.projects enable row level security;
alter table public.quotes enable row level security;

-- projects: lectura pública solo de proyectos publicados
drop policy if exists "projects_public_read_published" on public.projects;
create policy "projects_public_read_published"
  on public.projects
  for select
  to anon, authenticated
  using (published = true);

-- projects: el admin autenticado puede ver borradores y gestionar todo
drop policy if exists "projects_admin_all" on public.projects;
create policy "projects_admin_all"
  on public.projects
  for all
  to authenticated
  using (true)
  with check (true);

-- quotes: solo el admin autenticado
drop policy if exists "quotes_admin_all" on public.quotes;
create policy "quotes_admin_all"
  on public.quotes
  for all
  to authenticated
  using (true)
  with check (true);

-- 4) STORAGE: BUCKETS PÚBLICOS --------------------------------------------------

insert into storage.buckets (id, name, public)
values
  ('projects', 'projects', true),
  ('sketches', 'sketches', true),
  ('materials', 'materials', true)
on conflict (id) do update set public = true;

-- Lectura pública de los archivos de estos buckets
drop policy if exists "jazmin_public_read_media" on storage.objects;
create policy "jazmin_public_read_media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id in ('projects', 'sketches', 'materials'));

-- Subida / modificación / borrado solo para usuarios autenticados
drop policy if exists "jazmin_auth_insert_media" on storage.objects;
create policy "jazmin_auth_insert_media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id in ('projects', 'sketches', 'materials'));

drop policy if exists "jazmin_auth_update_media" on storage.objects;
create policy "jazmin_auth_update_media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id in ('projects', 'sketches', 'materials'))
  with check (bucket_id in ('projects', 'sketches', 'materials'));

drop policy if exists "jazmin_auth_delete_media" on storage.objects;
create policy "jazmin_auth_delete_media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id in ('projects', 'sketches', 'materials'));

-- 5) RECARGA DE CACHÉ DE POSTGREST ---------------------------------------------

notify pgrst, 'reload schema';

-- =============================================================================
-- Después de ejecutar este script:
-- 1. Crea el usuario administrador en Authentication → Users → Add user
--    (marca "Auto Confirm User").
-- 2. Recarga el sitio: /portafolio ya debe leer los proyectos publicados.
-- =============================================================================
