# Muebles Jazmín · Sitio web + panel administrativo

Sitio de **Muebles Jazmín**, taller de muebles a medida en Bogotá (cocinas integrales, closets, muros de TV, comedores, camas y estudios). Incluye:

- **Sitio público** con concepto visual *Taller Abierto*: landing editorial, portafolio dinámico con filtros y modal de detalle, página de materiales y contacto con WhatsApp.
- **Panel admin** (`/admin`) para subir proyectos (fotos y bocetos) y gestionar cotizaciones con precios, IVA 19 %, cambio de estado, envío por WhatsApp y PDF imprimible (diálogo de impresión del navegador).
- **Supabase** para base de datos (tablas `projects` y `quotes`), Storage (`projects`, `sketches`, `materials`) y Auth del administrador.
- **Export estático** (`output: 'export'`) listo para Netlify u otro hosting estático.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript estricto
- CSS Modules + sistema de tokens en `app/globals.css`
- GSAP + ScrollTrigger para animaciones (respeta `prefers-reduced-motion`)
- Supabase (`@supabase/ssr`, `@supabase/supabase-js`) con cliente de navegador + RLS
- Zod para validaciones

## Estructura

```
app/
├── layout.tsx              # HTML, fuentes (Fraunces + Manrope) y metadatos globales
├── globals.css             # Tokens y estilos base del sitio
├── robots.ts / sitemap.ts
├── (site)/                 # Sitio público (Header + Footer)
│   ├── layout.tsx
│   ├── page.tsx            # Home "Taller Abierto"
│   ├── portafolio/
│   ├── materiales/
│   └── contacto/
└── admin/
    ├── layout.tsx          # Layout raíz del admin (sin chrome público)
    ├── admin.css           # Sistema visual del panel + estilos de impresión
    ├── login/page.tsx      # Login público
    └── (panel)/            # Rutas protegidas (guard de sesión en cliente)
        ├── layout.tsx
        ├── proyectos/      # Listado, nuevo, editar?id=
        └── cotizaciones/   # Listado, nueva, ver?id=
components/
├── site/                   # Secciones y componentes del sitio público
├── layout/                 # Header, MobileMenu, Footer
├── features/portafolio/    # ProyectoCard, Grid, Filters, Modal
├── features/cotizacion/    # Formulario de ítems, resumen, botón PDF
├── features/admin/         # ProyectoForm, ProyectoEditor, CotizacionDoc, CotizacionDetalle
└── (sections/, ui/, ...)   # Componentes heredados de la landing anterior
hooks/                      # use-proyectos, use-cotizaciones, use-auth
lib/
├── constants.ts            # Datos de negocio y mensajes de WhatsApp
├── sample-projects.ts      # Proyectos de respaldo si Supabase no tiene publicados
├── services/               # Servicios Supabase (proyectos, cotizaciones, storage)
├── supabase/               # client-browser.ts (navegador) y client.ts (admin servidor, opcional)
├── validations/            # Esquemas Zod
└── types.ts                # Dominio (camelCase) y DTO (snake_case)
supabase/setup.sql          # Script único de tablas, RLS, permisos y buckets
```

## Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:3000
npm run type-check # tsc --noEmit
npm run build      # genera ./out (export estático)
```

### Variables de entorno (`.env.local`)

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase (pública) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave publishable/anon (pública, protegida por RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Solo servidor/scripts. **El sitio no la usa**; nunca exponerla |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio para SEO, sitemap y Open Graph |

Después de editar `.env.local`, reinicia `npm run dev`.

### Configurar Supabase (una vez)

1. Abre **Supabase Dashboard → SQL Editor** y ejecuta el contenido de `supabase/setup.sql`. Crea/ajusta tablas, permisos, políticas RLS y los buckets públicos `projects`, `sketches` y `materials`.
2. Crea el usuario administrador en **Authentication → Users → Add user** (marca *Auto Confirm User*).
3. Entra a `/admin/login` con ese usuario.

> Si el portafolio muestra el aviso de "No pudimos conectar con el portafolio en línea", casi siempre es porque falta ejecutar `supabase/setup.sql` (permisos `GRANT` + políticas RLS). Mientras tanto el sitio muestra una selección de proyectos de respaldo.

### Despliegue en Netlify

- Build command: `npm run build`
- Publish directory: `out`
- Añade las variables `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `NEXT_PUBLIC_SITE_URL` en *Site configuration → Environment variables*.

El sitio es 100 % estático: las rutas dinámicas se resuelven con modales (portafolio) y query params `?id=` (admin), compatibles con `output: 'export'`.

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Home "Taller Abierto" con portafolio dinámico |
| `/portafolio` | Galería con filtros por categoría (texto libre) y búsqueda |
| `/materiales` | Materiales, cómo elegir y beneficios |
| `/contacto` | Datos del taller + formulario que abre WhatsApp |
| `/admin/login` | Acceso del administrador |
| `/admin/proyectos` | Listado, publicar/despublicar y eliminar proyectos |
| `/admin/proyectos/nuevo` · `/admin/proyectos/editar?id=` | Crear / editar proyecto y subir fotos y bocetos |
| `/admin/cotizaciones` | Listado con filtros por estado |
| `/admin/cotizaciones/nueva` | Cotizador con ítems, IVA 19 %, vista previa y PDF |
| `/admin/cotizaciones/ver?id=` | Detalle, cambio de estado, WhatsApp al cliente y PDF |

## Notas

- Las tablas y columnas están en inglés (`projects`: `title`, `description`, `category`, `location`, `images`, `sketches`, `created_at`, `updated_at`, `published`; `quotes`: `customer_name`, `customer_email`, `customer_whatsapp`, `items`, `subtotal`, `tax`, `total`, `status`, `created_at`, `pdf_url`). `category` es texto libre, sin enum.
- El PDF se genera con el diálogo de impresión del navegador (*Guardar como PDF*) usando los estilos `@media print` de `app/admin/admin.css`.
- Datos de contacto y mensajes de WhatsApp: `lib/constants.ts`.
