# Nexbloq — Landing page

Landing en Next.js 16.4.2, React 19 y Tailwind CSS 4.3.3, adaptada a escritorio y móviles.

## Desarrollo

```sh
pnpm dev
pnpm build
pnpm start
```

## Estructura

```text
src/
├── app/                       # Rutas, layout, metadatos y estilos globales
│   └── page.tsx               # Entrada de la ruta: renderiza Home
├── components/
│   ├── layout/                # SiteHeader y SiteFooter
│   └── ui/                    # Container, Card, ButtonLink, Section,
│                              # SectionHeading y StatusDot
├── config/
│   └── site.ts                # Contacto y navegación compartida
└── features/
    └── home/
        ├── home.tsx           # Composición y orden de la landing
        ├── sections/          # Hero, About, Projects, Services, Pricing,
        │                      # Testimonials, FAQ, Contact y otras secciones
        ├── components/        # Tarjetas de proyectos, planes, testimonios,
        │                      # selector interactivo de servicios y escultura
        └── data/              # Proyectos, planes, servicios, testimonios,
                               # preguntas frecuentes y etapas del proceso
```

Las imágenes se guardan en `public/images/`; sus fuentes están en `SOURCES.md`.

### Convenciones

- `app` solo se ocupa del enrutamiento y la configuración de Next.js.
- `features/home/home.tsx` define el orden de las secciones. Cada sección vive en su propio archivo.
- Los componentes exclusivos de la landing permanecen en `features/home/components`.
- Los elementos compartidos entre páginas pertenecen a `components/ui` o `components/layout`.
- El contenido repetido se edita en `features/home/data`; los datos generales del sitio, en `config/site.ts`.
- Se usan imports `@/` para módulos compartidos y relativos dentro de la misma funcionalidad.
- Las secciones son Server Components. Solo `features/home/components/services.tsx` necesita `"use client"` para su estado y navegación con teclado.
- `globals.css` contiene la importación y tokens de Tailwind, estilos base y efectos decorativos; la maquetación permanece en utilidades Tailwind.

La maquetación, colores, tipografía, espaciado y estados adaptables se implementan con utilidades Tailwind en los componentes.

## Referencias de contenido

Contenido consultado el 16 de octubre de 2026:

- https://nexbloq.com/
- https://nexbloq.com/sobre-mi
- https://nexbloq.com/servicios
- https://nexbloq.com/proyectos

El diseño sigue el PDF proporcionado por el usuario. Los nombres de proyectos, servicios, testimonios y datos de contacto proceden de Nexbloq. Las imágenes son ilustrativas, no capturas de los proyectos. No se publicaron tarifas en las fuentes consultadas: los planes se presentan como propuestas a medida. Los botones de contacto abren el correo y los enlaces de proyectos llevan al portfolio actual.
