-- Tabla para guardar el test gratuito de la página.
-- Correr una sola vez en el proyecto de Supabase que se elija (SQL Editor).
-- La página solo puede INSERTAR filas; leerlas requiere entrar al panel de Supabase.

create table if not exists public.test_respuestas (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  nombre text not null,
  negocio text not null,
  whatsapp text not null,
  calificacion smallint not null check (calificacion between 0 and 100),
  nivel text,
  puntos_por_area jsonb,
  respuestas jsonb,
  recomendaciones jsonb
);

alter table public.test_respuestas enable row level security;

-- Cualquiera puede mandar su test (la página usa la llave pública), nadie puede leerlos desde fuera.
create policy "la pagina puede guardar tests"
  on public.test_respuestas for insert
  to anon
  with check (true);
