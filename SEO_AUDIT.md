# Auditoría e implementación SEO — Nexbloq

Fecha: 20/10/2026. Sitio canónico propuesto: `https://nexbloq.com/`. Mercado principal: Lima y Perú; idioma: español. Esta auditoría distingue lo observado en el repositorio de lo que requiere comprobar el dominio publicado. No se consultó ni modificó `.env.local`.

## Estado inicial

El proyecto usa Next.js 16.4.2 con App Router, React 19 y TypeScript. Había tres páginas públicas (`/` y dos legales), una ruta `/proyectos` sin página, y dos endpoints de contacto. La portada agrupaba seis servicios en un panel de pestañas: el HTML inicial solo exponía el detalle del primer servicio. Los menús de secciones usaban botones con desplazamiento por JavaScript. La portada tenía un H1 y encabezados de sección; las páginas legales tenían H1 y H2. La imagen principal usa `next/image`, AVIF y `priority`; las imágenes de servicios son WebP y tienen texto alternativo. Los proyectos usan imágenes de referencia, no capturas verificadas de los trabajos.

| Clasificación | Hallazgo inicial | Consecuencia / estado |
| --- | --- | --- |
| Confirmado | Faltaban `robots.txt`, `sitemap.xml` y canonical por página. | Se implementaron. |
| Confirmado | No había Open Graph, Twitter Card ni imagen social específica. | Se implementaron y se generó una imagen 1200 × 630. |
| Confirmado | No había datos estructurados ni páginas independientes de servicios. | Se añadieron cinco páginas diferenciadas y JSON-LD. |
| Confirmado | Los enlaces del menú y footer eran botones. | Se transformaron en enlaces a fragmentos con el desplazamiento actual. |
| Riesgo potencial | Animaciones con WebGL y varios Client Components pueden incrementar JS/INP en móviles. | Requiere medición; no se eliminaron efectos sin datos. |
| Riesgo potencial | Las cifras visibles “100%” y “99%” y los testimonios necesitan respaldo verificable. | Se conservaron para no alterar la web, pero deben revisarse editorialmente. |
| Riesgo potencial | Las imágenes de proyectos son ilustrativas. | Evitar describirlas como capturas reales de clientes. |
| Externo/no verificado | Estado HTTP, indexación, redirecciones del hosting, Core Web Vitals de campo, Search Console y Search Analytics del dominio publicado. | El dominio no fue accesible desde las herramientas de consulta de esta sesión. |

## Mejoras implementadas

- Metadatos únicos para portada, páginas legales y cinco servicios: title, description, canonical absoluto, `robots`, Open Graph con `es_PE`, Twitter Card e imagen social. `metadataBase` se configuró en el layout y el idioma del documento es `es-PE`.
- Imagen social generada a partir del icono existente: `public/images/nexbloq-social.png` (1200 × 630), sin incorporar afirmaciones no verificadas.
- `robots.txt` permite las páginas públicas y excluye `/api/` del rastreo. `sitemap.xml` contiene solo la portada, cinco servicios y las dos páginas legales; no incluye fechas inventadas.
- Redirección permanente en Next.js del host `www.nexbloq.com` al dominio sin `www`. HTTP → HTTPS queda pendiente en la plataforma de hosting/CDN y debe comprobarse con solicitudes reales.
- Página 404 propia y respuestas 404 para slugs de servicios desconocidos (`dynamicParams = false`).
- JSON-LD de `Organization`, `WebSite` y `WebPage` en portada; `Service`, `WebPage` y `BreadcrumbList` en páginas de servicio. Se emplean únicamente nombre, correo, URL, logotipo y perfil de Facebook existentes. No se añadió `LocalBusiness` porque faltan datos verificables de dirección, horario y condiciones de atención.
- Cinco páginas estáticas de servicios con propósito distinto, explicación, alcance, proceso, CTA y enlaces relacionados. No se crearon páginas genéricas de “diseño web” y “desarrollo web” que duplicaran la portada o los servicios específicos.
- Enlaces HTML reales desde la portada hacia cada servicio y en la navegación por secciones, con el comportamiento de scroll existente cuando funciona JavaScript.
- Preparación opcional de verificación de Search Console mediante `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`; sin valor no se emite la etiqueta. No se añadió GA4 sin ID ni definición de consentimiento y medición.

## Mapa inicial de palabras clave

La intención se infiere de la formulación de las consultas; no se dispone de volumen, dificultad ni competencia medidos. Prioridad **alta** significa posible búsqueda de contratación, no promesa de posicionamiento.

| Grupo / consultas candidatas | Intención | URL objetivo | Prioridad |
| --- | --- | --- | --- |
| Diseño de páginas web en Lima/Perú; desarrollo web en Lima; desarrollo de páginas web profesionales | Buscar proveedor general y evaluar servicios | `/` | Alta |
| Creación de páginas web para empresas; sitio web corporativo | Contratar presencia empresarial | `/servicios/sitios-corporativos` | Alta |
| Diseño de landing pages; desarrollo de landing pages en Perú | Contratar página para campaña u oferta | `/servicios/landing-pages` | Alta |
| Desarrollo de sistemas web a medida; software para empresas | Resolver proceso interno específico | `/servicios/sistemas-web` | Alta |
| Rediseño de páginas web; diseño UX/UI en Perú | Mejorar web o interfaz existente | `/servicios/redisenio-web` | Alta |
| Mantenimiento de páginas web | Buscar soporte posterior al lanzamiento | `/servicios/mantenimiento-web` | Alta |
| Dominio, hosting y correo | Complemento de un proyecto web | `/#servicios` | Media; página propia solo si existe contenido y demanda suficientes |

Las páginas legales responden a su propio nombre y no se usan para captar consultas comerciales. Los proyectos siguen en `/#proyectos`, según el diseño y la navegación vigentes.

## Archivos creados y modificados

**Creados:** `src/config/seo.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/not-found.tsx`, `src/app/servicios/[slug]/page.tsx`, `src/features/services/service-pages.ts`, `public/images/nexbloq-social.png`, `SEO_AUDIT.md`.

**Modificados:** `src/app/layout.tsx`, `src/app/page.tsx`, las dos páginas legales, `src/features/home/sections/services.tsx`, `src/components/layout/desktop-navigation.tsx`, `mobile-navigation.tsx`, `footer-navigation.tsx` y `next.config.ts`.

## Validación ejecutada

- `pnpm exec tsc --noEmit`: **pasó** tras los cambios de páginas y componentes.
- Inspección del código: sitemap enumera 8 URLs públicas existentes; `robots.ts` no bloquea ninguna de ellas; los canonical siguen los mismos slugs; la imagen social existe y se inspeccionó visualmente.
- `pnpm build` con Turbopack: se inició, pero quedó sin salida adicional durante la compilación y se interrumpió; **no aprobado**.
- `pnpm exec next build --webpack`: **falló por entorno**, con `getaddrinfo ENOTFOUND fonts.googleapis.com` al descargar Geist y MuseoModerno definidos antes de esta tarea. No confirma errores de aplicación ni permite declarar aprobado el build.
- No hay script de lint configurado en `package.json`; no se ejecutó lint.
- No se pudo comprobar HTML servido, rutas HTTP, hidratación, diseño responsive ni Lighthouse porque no terminó un build ejecutable en este entorno. Tampoco se validaron datos estructurados con una URL pública accesible.

## Pendientes externos y de medición

1. En un entorno con acceso a Google Fonts, ejecutar `pnpm build`, iniciar la aplicación y probar `/`, los cinco servicios, legales, `robots.txt`, `sitemap.xml` y una ruta inexistente. Inspeccionar en HTML title, description, canonical, OG/Twitter y JSON-LD; validar este último con [Schema Markup Validator](https://validator.schema.org/) y [Rich Results Test](https://search.google.com/test/rich-results). Un tipo válido no garantiza un resultado enriquecido.
2. Configurar en el hosting la redirección permanente HTTP → HTTPS y verificar junto con `www` → sin `www`, usando las cuatro variantes del dominio y URLs internas. Confirmar que la URL elegida coincide con los canonical y el sitemap. [Guía de canonical de Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
3. Crear o verificar la propiedad de dominio en Google Search Console mediante DNS o el método que permita el hosting. Si se usa meta tag, establecer `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` en la plataforma y reconstruir. Enviar `https://nexbloq.com/sitemap.xml` y seguir cobertura, consultas, clics e impresiones. [Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview).
4. Definir propiedad GA4, política de consentimiento aplicable e identificador antes de instalar la etiqueta. Medir como conversión el **envío confirmado por la API**, no solo el clic del botón, y verificarlo en DebugView. No se añadieron IDs ni scripts de terceros sin esos datos.
5. Medir móvil y escritorio con PageSpeed Insights/Lighthouse y datos de campo en Search Console: LCP, INP y CLS. Revisar especialmente Orb, DotGrid, LogoLoop, fuentes y carga de imágenes. La portada ya usa AVIF/WebP y `priority` para su imagen principal; no se cambió el diseño sin datos.
6. Confirmar si el negocio cumple los requisitos de Google Business Profile (atención presencial o área de servicio real) antes de crear un perfil. Mantener nombre, correo y ubicación coherentes. No publicar dirección, teléfono ni horarios supuestos.
7. Verificar que proyectos, testimonios y porcentajes de satisfacción visibles representen datos reales y documentados. Evaluar actualizar la fecha mostrada en las páginas legales si corresponde a una revisión auténtica.

## Próximos 30, 60 y 90 días

**30 días:** completar build y pruebas HTTP en un entorno con red, configurar redirecciones del hosting, verificar Search Console, enviar sitemap y revisar indexabilidad de las páginas nuevas. Obtener una línea base de Core Web Vitals y conversiones.

**60 días:** analizar consultas y páginas de destino reales en Search Console, mejorar títulos y contenido según intención, contrastar consultas de Lima frente a Perú y revisar CTR e indexación. Recoger preguntas frecuentes reales de clientes para enriquecer cada servicio.

**90 días:** publicar casos de proyectos verificables con problema, solución e imágenes auténticas cuando haya autorización; evaluar contenido adicional solo donde las consultas y necesidades lo justifiquen. Comparar tráfico orgánico cualificado, contactos confirmados y datos de rendimiento con la línea base.

## Fuentes técnicas

- Documentación local de Next.js 16.4.2: `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/robots.md`, `sitemap.md`, `opengraph-image.md`; `04-functions/generate-metadata.md` y `generate-static-params.md`.
- Google Search Central: [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization).
