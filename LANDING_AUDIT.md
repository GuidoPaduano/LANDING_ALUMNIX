# Alumnix Landing 2.0 — Auditoría de etapa 5

Fecha: 10 de diciembre de 2026. Alcance: código local acumulado de las etapas anteriores y ajustes de calidad de etapa 5. **Estado al cerrar la auditoría: validación local, anterior al push a main autorizado posteriormente por el usuario. Este informe no acredita un despliegue en producción.**

## Resumen ejecutivo

La landing conserva las composiciones aprobadas. Se renovaron metadatos y Open Graph, se protegió la indexación por entorno, se corrigieron aspectos de teclado y se añadieron cabeceras compatibles. Next.js se actualizó puntualmente de 16.0.10 a 16.5.1, junto con su configuración ESLint y dependencias transitivas afectadas, dentro de versiones compatibles. No se ejecutó `npm audit fix --force` ni se cambió Zod a una versión mayor.

Lighthouse de laboratorio, perfil público simulado en localhost, obtuvo 100/100 en rendimiento, accesibilidad, buenas prácticas y SEO en escritorio y móvil. La matriz de nueve anchos no presentó desbordamiento horizontal. Estos resultados **no son métricas de campo, una certificación WCAG ni una validación de entrega de correos en producción**.

`npm audit` pasó de 9 paquetes con avisos (1 crítico, 7 altos y 1 moderado) a 1 alto: Zod 3. Su corrección requiere migrar a Zod 4, pendiente de autorización por tratarse de un cambio mayor. La actualización de seguridad de Next está solo en local: no protege todavía el despliegue existente.

## Estado del proyecto y archivos

Nuevos:
- `lib/site.ts`: dominio, textos SEO, alt de OG y política de indexación.
- `next.config.ts`: cabeceras de seguridad e indexación de respuestas.
- `app/fonts/Inter-SemiBold.ttf`: instancia estática de la fuente oficial local para OG, con licencia OFL existente.
- `app/apple-icon.png`, `app/favicon.ico`, `public/brand/alumnix-logo.png`: derivados programáticamente de los SVG oficiales, sin alterar originales ni proporciones.
- `tests/site.test.cjs`: regresión de indexación por entorno, sitemap y robots.
- `audit/summary.json`: resultados de laboratorio, matriz responsive y auditoría de dependencias.
- `LANDING_AUDIT.md`: este informe.

Modificados:
- `app/layout.tsx`: metadatos, viewport, JSON-LD, skip link y carga de Vercel Analytics únicamente en sus entornos.
- `app/opengraph-image.tsx`: nueva composición de 1200 × 630, generada estáticamente con `next/og` en Node.
- `app/robots.ts`, `app/sitemap.ts`: coherencia con entorno y dominio canónico.
- `app/page.tsx`: destino accesible del skip link y eslogan oficial del footer «Tu colegio digital.». No se cambian las demás composiciones.
- `app/_header.tsx`: Escape, retorno del foco, relación ARIA del menú y altura/desplazamiento del menú en pantallas bajas.
- `components/product-carousel.tsx`: prioridad alta de la primera captura y carga diferida del modal. Se conservan capturas, orden y funcionamiento.
- `package.json`, `package-lock.json`: actualización puntual de seguridad, sin nuevos paquetes de producto ni actualización mayor.
- `AGENTS.md`, `BRAND_GUIDELINES.md`, `.env.example`: alcance, identidad, configuración y comprobaciones.

Los cambios locales previos de escudos, ejemplos ficticios, comunidad compacta y etapa 4 siguen presentes. El backend escolar, base de datos, DNS, Cloudflare, dominios, buzón Zoho y credenciales no se modificaron.

## SEO on-page y técnico

- Título y meta description: exactamente los propuestos para etapa 5.
- Un H1, encabezados jerárquicos y landmarks; `lang="es-AR"`.
- Verificación HTTP del perfil público: 200, cero IDs duplicados y cero destinos de anclas ausentes.
- Las capturas tienen alt descriptivo; marca decorativa con alt vacío y oculta a tecnologías asistivas. Los iconos con texto no añaden nombres redundantes.
- No se añadieron keywords artificiales ni nuevas secciones.
- Canonical y `metadataBase`: `https://www.alumnix.com.ar`.
- Lectura de producción: `https://www.alumnix.com.ar` devuelve 200; `https://alumnix.com.ar` responde 308 hacia `https://www.alumnix.com.ar/`. La redirección ya existía y se conserva.
- Producción actual: meta `index, follow`, canonical correcto, robots y sitemap accesibles. Esto acredita indexabilidad técnica, no confirma que Google ya haya indexado la página.
- Producción Vercel (`VERCEL_ENV=production`): indexación habilitada, sitemap con una única URL y robots permitiendo la landing y excluyendo `/api/`.
- Preview/desarrollo: meta noindex, cabecera `X-Robots-Tag: noindex, nofollow`, robots restrictivo y sitemap vacío. Preview no se habilita aunque `ALLOW_INDEXING=true` esté presente.
- Fuera de Vercel se exige `ALLOW_INDEXING=true` de forma explícita para producción. **Verificar después del despliegue que Vercel exponga `VERCEL_ENV` y que la URL pública siga indexable**; no configurar esta excepción en previews.
- Se eliminó `lastModified: new Date()` del sitemap: cada build no implica una modificación editorial real.
- Favicon 32 × 32, Apple Touch Icon 180 × 180 y viewport sin bloquear el zoom.
- GET locales de favicon, Apple icon, icon existente, logo, OG, robots y sitemap: 200 con tipos MIME correctos. Ruta inexistente: 404.

No se alteraron configuraciones de dominios o hosting. La nueva política por entorno está probada con tests; queda pendiente verificar sus respuestas en el despliegue autorizado.

## Datos estructurados

Se conservaron y ajustaron los bloques JSON-LD existentes:

| Tipo | Información |
| --- | --- |
| `Organization` | Alumnix, URL, logo oficial, área AR y contacto corporativo confirmado `contacto@alumnix.com.ar`. |
| `WebSite` | Nombre, URL, nombre alternativo e idioma es-AR. |
| `SoftwareApplication` | Nombre, URL, descripción conocida, categoría EducationalApplication, idioma y editor vinculado a Organization. |
| `FAQPage` | Las ocho preguntas actualmente visibles, sin reintroducir preguntas retiradas. |

Sintaxis JSON parseada correctamente desde la respuesta HTML. No se añadieron ofertas, precios, puntuaciones, reseñas, clientes, direcciones o perfiles sociales. La validez sintáctica no garantiza elegibilidad para resultados enriquecidos: no se inventan datos para satisfacer requisitos de Google. Validación remota con Rich Results Test/Schema Markup Validator pendiente tras publicar.

## Open Graph y marca

- PNG real generado: **1200 × 630**, aproximadamente 58 KiB.
- Fondo #090B1B, blanco, acentos #98C31E y texto secundario #DDF0F2.
- Logotipo invertido original `08_Logotipo_Invertido_Color.svg`, incluido su eslogan, y X blanca original `06_Isotipo_Blanco.svg` con baja opacidad. Sin reconstruir ni recolorear trazados.
- Inter SemiBold real: instancia estática de peso 600 derivada de `InterVariable.woff2`; no se cambia la tipografía de la landing. FontTools se usó como herramienta temporal fuera del proyecto, no como dependencia de la aplicación.
- Titular «Toda tu institución. Conectada en un solo lugar.» y descriptor «Software de gestión educativa».
- OG y Twitter summary_large_image tienen URL absoluta y alt. Next añade su hash de invalidación a la URL OG; ambos destinos resuelven la misma imagen.
- Render estático en build, sin descarga de fuentes en runtime ni ruta Edge dinámica. Desaparece el aviso anterior de generación estática desactivada por Edge para esta imagen.
- Imagen inspeccionada visualmente. No se utilizó IA. El archivo y los colores de los SVG originales permanecen intactos.

Vista local: `http://127.0.0.1:3000/opengraph-image`. Las cachés de WhatsApp/LinkedIn/Facebook/X deben comprobarse tras el despliegue; no se garantiza que se actualicen inmediatamente.

## Rendimiento: resultados reales de laboratorio

Lighthouse **13.8.0**, HeadlessChrome **158**, Node **26.4.0**, localhost, build optimizado. Una ejecución por perfil y fase; no son medianas ni resultados de producción.

- Escritorio: 1350 × 940, simulación 10 Mbps/40 ms, CPU ×1.
- Móvil: 412 × 823, DPR 1.75, simulación 1.6 Mbps/150 ms, CPU ×4.
- Perfil «después»: indexación pública simulada con `ALLOW_INDEXING=true` en un servidor enlazado exclusivamente a 127.0.0.1. No activa ni despliega servicios externos. Luego se restaura el build local noindex.
- Vercel Analytics no se carga en localhost porque su endpoint no existe allí; se conserva en Vercel. La carga de red real del proveedor y latencia del hosting no forman parte de estas mediciones.

| Métrica | Antes escritorio | Después escritorio | Antes móvil | Después móvil |
| --- | ---: | ---: | ---: | ---: |
| Rendimiento | 100 | 100 | 100 | 100 |
| Accesibilidad automática | 100 | 100 | 100 | 100 |
| Buenas prácticas | 96 | 100 | 96 | 100 |
| SEO, perfil público | 100 | 100 | 100 | 100 |
| FCP | 0,306 s | 0,284 s | 1,057 s | 1,054 s |
| LCP | 0,626 s | 0,304 s | 1,057 s | 1,054 s |
| TBT | 0 ms | 0 ms | 3 ms | 0 ms |
| CLS | 0 | 0 | 0 | 0 |
| Transferencia total | 634.718 B | 633.902 B | 651.867 B | 651.389 B |
| Solicitudes | 22 | 21 | 24 | 23 |
| JavaScript transferido | 195.498 B | 197.499 B | 195.498 B | 197.499 B |

El pequeño incremento neto de JS acompaña la actualización de seguridad; no se afirma una reducción global de JavaScript. El modal se solicita al abrirlo, compensando parte del coste del framework actualizado. La variación de una ejecución no prueba causalidad ni garantiza tiempos reales.

Correcciones: `fetchPriority=high` en la primera captura; modal de ampliación diferido con estado de carga accesible; script Vercel ausente en localhost; OG estático; dependencias vulnerables actualizadas. Se mantienen los WebP originales sin pérdida, `next/image`, proporciones, carga diferida de otras capturas, Inter local y animaciones CSS livianas. No se degradó la nitidez.

En el perfil local noindex, Lighthouse SEO da **69 por bloqueo de indexación intencional**. No se ocultó esa condición: los informes `preview-after-*` la registran, y el perfil público se auditó por separado. La exclusión de previews es correcta y no debe eliminarse para mejorar una puntuación local.

INP: no medido. Requiere datos de campo de usuarios reales; no se usa TBT como sustituto ni se inventan valores de CrUX/Search Console. Debe revisarse después del lanzamiento cuando haya datos disponibles.

Resultados resumidos: [audit/summary.json](audit/summary.json). Informes completos de trabajo: `/tmp/alumnix-stage5-audits/before-{desktop,mobile}.report.{html,json}` y `after-{desktop,mobile}.report.{html,json}`. Los archivos temporales son evidencia de esta sesión y no una dependencia del producto.

## Responsive y comodidad de uso

Lighthouse extendido con medición del DOM y capturas completas, más inspección visual y pruebas manuales locales:

| Ancho | Ancho real del documento | Overflow horizontal | Accesibilidad automática |
| ---: | ---: | --- | ---: |
| 320 | 320 | No | 100 |
| 375 | 375 | No | 100 |
| 390 | 390 | No | 100 |
| 430 | 430 | No | 100 |
| 768 | 768 | No | 100 |
| 1024 | 1024 | No | 100 |
| 1280 | 1280 | No | 100 |
| 1440 | 1440 | No | 100 |
| 1920 | 1920 | No | 100 |

Un H1 y anclas correctas en los nueve perfiles. Se inspeccionaron las capturas y composiciones, especialmente Hero, diferencial, comunidad compacta, seguridad y contacto a 320 px, y las transiciones de retícula en tablet/escritorio. Texto general de 16 px, campos de 48 px y controles táctiles amplios. Las descripciones completas siguen visibles; no se usa truncamiento para hacerlas caber.

Menú móvil: apertura por teclado, Escape y devolución del foco comprobados. Se limita su altura al viewport y permite desplazamiento en pantallas bajas. El header sigue fijo y el menú superpuesto no cambia la posición del ancla al cerrarse.

Modal: carga diferida, foco inicial en cierre, ciclo de Tab dentro del diálogo, Escape y devolución del foco al botón de captura comprobados en el navegador. El acercamiento conserva la imagen original desplazable; no se han cambiado sus funciones.

Carrusel: manual, sin autoplay, teclas de flechas/Inicio/Fin y controles existentes conservados. Los slides inactivos siguen inertes. Personalización: botones nativos, cambio manual y anuncio del nombre. FAQ: solo una respuesta abierta; estados accesibles y transiciones existentes. Formulario: validación, carga, error conservando datos y éxito comprobados mediante simulación local de etapa 4 y tests de regresión.

No se realizó una campaña de pruebas en dispositivos físicos, navegadores móviles reales ni con todas las combinaciones de tecnología asistiva.

## Accesibilidad

WCAG 2.2 AA se usó como referencia, **sin declarar cumplimiento integral**.

- Lighthouse no encontró fallos automáticos en las vistas iniciales auditadas.
- Skip link visible al recibir foco; primer Tab y traslado al landmark principal comprobados.
- Menú, modal, selectores, etiquetas, foco, estados de validación y acordeón revisados.
- Prueba real de emulación `prefers-reduced-motion: reduce`: `scrollBehavior=auto`, animaciones del núcleo `none` y control de pausa oculto porque no hay movimiento que pausar. El isotipo central permanece estático.
- Las animaciones normales mantienen pausa manual y no retrasan el contenido.

Contrastes calculados sobre los tokens opacos principales:

| Combinación | Relación |
| --- | ---: |
| Blanco / azul eléctrico | 6,29:1 |
| Gris azulado / blanco | 5,77:1 |
| Gris azulado / azul hielo | 5,37:1 |
| Celeste pálido / azul tinta | 16,57:1 |
| Verde / azul tinta | 9,45:1 |
| Error / blanco | 6,57:1 |

Estos cálculos no sustituyen probar todos los estados superpuestos, ampliación, lectores de pantalla o interfaces de terceros. Recomendado antes de lanzamiento: VoiceOver/NVDA y zoom 200–400 % con personas usuarias.

## Seguridad y dependencias

- Next.js **16.0.10 → 16.5.1**, `eslint-config-next` a la misma versión y actualizaciones compatibles de transitivas afectadas. No hubo actualización masiva ni major forzado.
- `npm audit`: 9 avisos → 1 alto, sin críticos en el árbol local actual.
- Pendiente **Zod 3.25.76 / GHSA-mrhx-c7xc-m3w5**: versión corregida mayor 4.6.6 o posterior. Requiere autorización y migración con regresiones. La API actual limita el cuerpo a 16 KiB y usa campos acotados; esto reduce exposición, pero no se presenta como corrección del paquete.
- Patrones habituales de claves Resend, claves live y claves privadas en JS compilado: cero coincidencias; cero source maps públicos encontrados. Es una revisión acotada, no una garantía absoluta de ausencia de secretos.
- Variables Resend y Django se usan en servidor; no se registran valores sensibles. Se conserva recomendación de usar `DJANGO_URL` privada.
- La API mantiene validación en servidor, tamaño máximo, origen, honeypot, errores seguros, timeout, límite de frecuencia e idempotencia por instancia. Los tests de etapa 4 siguen pasando con el framework actualizado.
- No se amplió CORS. El formulario utiliza el endpoint del mismo origen.
- Cabeceras nuevas: `nosniff`, `strict-origin-when-cross-origin`, `DENY`, permisos de cámara/micrófono/geolocalización deshabilitados y CSP acotada a `base-uri`, `object-src`, `frame-ancestors`, `form-action`.
- La CSP **no es una política completa contra XSS**: no restringe scripts/estilos del framework ni recursos que podrían romperse sin ensayo. Una política con nonces/hashes requiere diseño y validación adicional. No se afirma protección completa por añadir una cabecera.
- HSTS ya estaba presente en producción vía Vercel. No se cambió hosting ni TLS.

### Capturas y afirmaciones públicas

Se revisaron las nueve capturas. El usuario confirmó explícitamente que los nombres, notas, asistencias y conversaciones son ficticios y están autorizados para mostrarse públicamente (10/12/2026). Se conservaron sin retocar.

Auditoría de código escolar solo en lectura, rama `develop`, sin certificar configuración desplegada:
- Conexiones: HTTPS y HSTS comprobados en la landing pública; `boletin/settings.py` contiene redirección HTTPS/HSTS cuando no DEBUG. No acredita por sí solo todos los canales o entornos de la plataforma.
- Accesos por rol: existen estructuras y permisos en la plataforma auditada; no se realizó una prueba de penetración ni exhaustiva de autorización.
- Registro general de actividad: no se obtuvo evidencia suficiente de un registro de auditoría general con cobertura/retención definidas. Pendiente de confirmación técnica.
- Respaldo periódico: se encontró `calificaciones/api_backups.py` y herramientas de **backup manual**, no prueba de programación periódica, retención o restauración en producción. Pendiente de evidencia operativa del proveedor/responsable.

Las afirmaciones se mantuvieron por alcance, pero deben confirmarse o ajustarse antes del lanzamiento comercial. No se añadieron certificaciones ni garantías de seguridad.

## Conversiones e integraciones: regresión de etapa 4

- 15 pruebas totales aprobadas: 13 de formulario/correos/eventos/UTM y 2 nuevas de indexación/robots/sitemap.
- Flujo predeterminado: landing → Django → Resend → correo corporativo. Sin modificaciones del backend escolar.
- Confirmación al interesado: implementada, **desactivada hasta configurar y verificar ausencia de duplicados en producción**.
- Alternativa Resend directa: preparada y excluyente con Django; no se activó.
- Zoho: no se cambió el buzón ni se validó entrega/recepción real. La auditoría de código no certifica el estado del servicio externo.
- UTM: cinco parámetros limitados, solo memoria, asociados al aviso interno; no al correo de confirmación ni a eventos.
- Nueve eventos locales de conversión revisados; solo `form_success` cuenta como conversión, sin nombres, correos, teléfonos ni mensajes.
- Vercel Analytics existente conservado en Vercel. No se instalaron GA4/GTM/Ads/Meta ni se activaron píxeles. Adaptadores externos y consentimiento siguen pendientes.
- No se enviaron correos a personas reales ni se validó producción con mocks.

Limitación de idempotencia/rate limit: memoria por instancia, no compartida ni persistente ante reinicios. Para tráfico de campañas, evaluar WAF o solución distribuida autorizada; no se creó una base de datos comercial.

## Search Console

No hay código de verificación HTML en el proyecto ni en la respuesta pública revisada. **Sí se encontró un TXT `google-site-verification` en DNS**, leído sin modificarlo. Esto no confirma acceso a una cuenta ni el estado actual de la propiedad.

Pasos pendientes para la persona administradora:
1. Abrir Search Console con la cuenta autorizada y comprobar si ya aparece la propiedad de dominio `alumnix.com.ar`; no crear otra innecesariamente.
2. Si falta acceso, solicitarlo al propietario existente. Si realmente hace falta una propiedad nueva, obtener el código real de Google y autorizar el método de verificación. No se inventan códigos ni se cambia DNS automáticamente.
3. Después del despliegue aprobado, enviar `https://www.alumnix.com.ar/sitemap.xml`.
4. Inspeccionar la URL principal y comprobar canonical elegida, respuesta 200 e indexabilidad. Solicitar indexación si corresponde.
5. Consultar Indexación/Páginas, incidencias y exclusiones; revisar Rendimiento y Core Web Vitals cuando existan datos de campo. No inferir indexación efectiva solo a partir de un sitemap accesible.

## Pendientes clasificados y configuraciones externas

### Críticos antes de publicar los nuevos cambios

- Revisar y autorizar el despliegue de la actualización de seguridad: el Next corregido todavía no está en producción.
- Verificar tras desplegar que la URL canónica pública mantenga `index, follow`, sin `X-Robots-Tag: noindex`, y que previews sigan bloqueados. Confirmar disponibilidad de `VERCEL_ENV` en el proyecto.

### Importantes

- Autorizar y ejecutar la migración mayor de Zod o acordar una alternativa compatible validada. El aviso alto permanece explícito.
- Aportar evidencia de registro de actividad y respaldos periódicos/restauración, o ajustar las afirmaciones públicas con aprobación.
- Validar versión y contrato efectivos del backend y las variables del flujo de correo; verificar remitente autorizado antes de activar confirmaciones o sustituir Django.
- Aprobar y publicar una política de privacidad real; definir responsables/contacto, finalidades, base aplicable, proveedores/transferencias, conservación y ejercicio de derechos. No se inventaron datos legales.
- Resolver consentimiento y estrategia de medición antes de conectar nuevos proveedores o píxeles; revisar también el proveedor preexistente.
- Comprobar entrega real con un entorno/destinatario de prueba autorizado, sin usar contactos reales ni declarar operatividad por mocks.
- Revisar límites distribuidos antes de campañas de volumen y obtener acceso a Search Console.

### Opcionales / mejoras posteriores

- Validación adicional con lectores de pantalla y dispositivos físicos; CSP más estricta con ensayo de compatibilidad.
- Medición de INP/LCP/CLS de campo y seguimiento de regresiones después del lanzamiento.
- Captura móvil real para el showcase, según requisitos ya documentados. No simular una interfaz móvil.
- Refresco de cachés sociales y validación remota de datos estructurados tras publicar.

## Checklist de lanzamiento comercial

- [x] Identidad, textos y recursos originales conservados.
- [x] Nueva imagen OG real, iconos, metadatos y JSON-LD validados localmente.
- [x] Dominio canónico y redirección existente auditados sin modificarlos.
- [x] Indexación por entorno probada; simulación pública y build local privado separados.
- [x] Lint, typecheck, build y 15 tests aprobados.
- [x] Lighthouse móvil/escritorio y nueve anchos registrados sin inventar resultados.
- [x] Teclado, modal, menú, movimiento reducido y estados de formulario revisados.
- [x] Usuario confirmó datos ficticios en capturas.
- [ ] Aprobar publicación de la actualización de seguridad.
- [ ] Resolver aviso mayor de Zod y evidencia de afirmaciones de seguridad.
- [ ] Validar configuración real de correo y aprobar política/consentimiento.
- [ ] Revisar producción, Search Console y cachés sociales después del despliegue autorizado.

## Referencias y reproducibilidad

- [Metadatos e imágenes de Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image).
- [Advisory crítico de Next corregido](https://github.com/advisories/GHSA-2464-fhr4-w9xw).
- [Advisory Zod pendiente](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5).
- [Google: comenzar con Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start).
- Evidencia de backend: [API de backups manuales](https://github.com/GuidoPaduano/PROYECTO_COMUNICACIONES/blob/develop/calificaciones/api_backups.py) y [configuración Django](https://github.com/GuidoPaduano/PROYECTO_COMUNICACIONES/blob/develop/boletin/settings.py), auditadas en lectura; no se presume equivalencia con producción.

Comprobación final del build local privado: meta y cabecera noindex, robots restrictivo y sitemap sin URLs, todos confirmados por HTTP. El build local emitió el aviso de deprecación `DEP0205` de Node 26; no impidió ninguna comprobación. No reaparecieron los avisos anteriores de Baseline ni del runtime Edge de Open Graph.

Comandos ejecutados: `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`, `npm audit --json`; Lighthouse mediante `npm exec --package=lighthouse`, instalado en caché de herramientas sin añadirlo al producto. Mediciones responsive con gatherer de lectura del DOM y capturas de Lighthouse en `/tmp/alumnix-stage5-audits/`. No se ejecutaron herramientas de explotación ni cambios externos.
