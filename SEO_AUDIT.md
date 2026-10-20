# Revisión SEO de Nexbloq: arquitectura de landing

Revisión: 20/10/2026. Dominio canónico: `https://nexbloq.com/`. No se consultó ni modificó `.env.local`; no se desplegó esta revisión.

## Resultado de la auditoría de las ocho URLs publicadas

Se abrió el `sitemap.xml` publicado y luego cada URL en el navegador. Las ocho cargaban como páginas independientes, con H1, canonical propio y `robots: index, follow`; ninguna redirigía ni mostraba 404. Esto describe el **despliegue anterior** y no el sitemap preparado en este cambio.

| URL anterior del sitemap | Estado observado antes de este cambio | Decisión |
| --- | --- | --- |
| `/` | Landing real, indexable | Mantener en sitemap |
| `/servicios/landing-pages` | Página real creada en el SEO de v4 | Redirigir a `/#servicios`; quitar del sitemap |
| `/servicios/sitios-corporativos` | Página real creada en el SEO de v4 | Redirigir a `/#servicios`; quitar del sitemap |
| `/servicios/sistemas-web` | Página real creada en el SEO de v4 | Redirigir a `/#servicios`; quitar del sitemap |
| `/servicios/redisenio-web` | Página real creada en el SEO de v4 | Redirigir a `/#servicios`; quitar del sitemap |
| `/servicios/mantenimiento-web` | Página real creada en el SEO de v4 | Redirigir a `/#servicios`; quitar del sitemap |
| `/politicas-de-privacidad` | Página legal real, indexable | Mantener en sitemap |
| `/terminos-y-condiciones` | Página legal real, indexable | Mantener en sitemap |

## Comprobación histórica antes de retirar rutas

El commit `e4118a6` creó las cinco páginas de servicios de **v4**. Tenían contenido propio y útil — introducción, casos de uso, alcance y proceso —, no eran páginas vacías. Se informó de ello al propietario antes de retirarlas. El contenido sigue recuperable en Git.

El proyecto **v3** ya tenía `/servicios`, `/servicios/landing-pages`, `/servicios/sitios-corporativos`, `/servicios/sistemas-web` y `/servicios/rediseno-ux-ui`. Tres slugs coincidían con las páginas nuevas; el de rediseño era distinto. Antes de este cambio, `/servicios` y `/servicios/rediseno-ux-ui` mostraban la página 404 en el dominio publicado. La API pública de Wayback no devolvió capturas para esas rutas, lo que no demuestra que nunca estuvieran publicadas.

El propietario revisó Search Console y respondió que estas URLs **no aparecen** con clics, impresiones o enlaces externos en el periodo consultado. No hubo acceso directo a los informes, por lo que no se puede afirmar que jamás hayan tenido tráfico o enlaces. Para proteger accesos antiguos se configuraron redirecciones permanentes de las siete rutas conocidas hacia la sección de servicios de la landing. Google recomienda mapear las URLs retiradas a destinos relevantes y vigilar el tráfico tras un cambio de URL: [guía de migración](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), [redirecciones](https://developers.google.com/search/docs/crawling-indexing/301-redirects).

## Arquitectura y SEO resultantes

- Una landing principal (`/`) conserva todas sus secciones, pestañas de servicios, animaciones y navegación. Se quitaron únicamente los enlaces tipo píldora que el SEO anterior había añadido debajo del panel de servicios.
- El nuevo sitemap contiene **solo tres URLs**: portada y dos páginas legales. No incluye redirecciones, rutas API, fragmentos o fechas de modificación inventadas.
- `robots.ts` permite rastrear `/`, no bloquea las páginas legales y apunta a `https://nexbloq.com/sitemap.xml`.
- La portada conserva title, description, canonical, Open Graph, Twitter Card e imagen social. Sus menús tienen enlaces HTML a fragmentos y mantienen el desplazamiento existente con JavaScript. El encabezado de servicios ahora describe de forma natural el trabajo desde Lima, Perú.
- El JSON-LD de la portada incluye `Organization`, `WebSite`, `WebPage` y los seis servicios **dentro de la propia landing**, con descripciones tomadas del contenido existente y URL `/#servicios`. No se inventaron dirección, teléfono, reseñas ni cifras.
- Las páginas legales conservan metadatos y canonical diferenciados. El host `www` continúa redirigiendo al dominio sin `www` según `next.config.ts`.

Archivos cambiados en esta revisión: `next.config.ts`, `src/app/sitemap.ts`, `src/app/page.tsx`, `src/features/home/sections/services.tsx`, `SEO_AUDIT.md`. Se retiraron `src/app/servicios/[slug]/page.tsx` y `src/features/services/service-pages.ts`.

## Validación y pendientes

- `pnpm exec next typegen` y `pnpm exec tsc --noEmit`: **pasaron**. Se retiró un archivo de tipos generado y obsoleto en `.next/types` que aún hacía referencia a la ruta eliminada.
- Se ejecutaron `sitemap()`, `robots()` y `next.config.ts` de forma aislada: el sitemap devolvió exactamente las tres URLs previstas; robots permitió `/` y apuntó al sitemap; se generaron siete reglas de redirección permanentes a `/#servicios`.
- En el servidor local de Next.js se abrió `/sitemap.xml` y el XML mostró exactamente esas tres URLs. `/robots.txt` permitió `/` y enlazó el sitemap canónico. Las rutas `/servicios/landing-pages` y la antigua `/servicios/rediseno-ux-ui` llevaron a `/#servicios`. La portada local mantuvo un H1, título, descripción, canonical, enlaces internos a fragmentos y JSON-LD con seis servicios de la landing.
- `pnpm build` (Turbopack) quedó sin salida durante la compilación y se interrumpió; **no se declara aprobado**. `pnpm exec next build --webpack` falló porque el entorno no pudo resolver `fonts.googleapis.com` para descargar Geist y MuseoModerno, fuentes ya existentes en el proyecto. No se modificó el diseño de fuentes para sortear esta limitación local.
- **Pendiente de despliegue:** el sitemap publicado aún puede mostrar ocho URLs hasta publicar este commit. Tras desplegar, comprobar que `/sitemap.xml` devuelve exactamente las tres URLs y que las siete rutas antiguas redirigen permanentemente a `/#servicios`.
- Tras el despliegue, reenviar el sitemap en Search Console y vigilar cobertura, páginas redirigidas, impresiones y clics. El sitemap ayuda al descubrimiento; no garantiza la indexación: [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview).
- Verificar en el hosting la redirección HTTP → HTTPS. Medir Core Web Vitals en móvil y revisar las afirmaciones visibles “100%” y “99%” antes de emplearlas como señales comerciales verificadas.
- No se añadió `LocalBusiness` ni instrumentación GA4 sin los datos y decisiones de consentimiento necesarios.

## Fuentes de implementación

Documentación local de Next.js 16.4.2: `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/sitemap.md`, `robots.md`; guía de `redirects` en `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/redirects.md`.
