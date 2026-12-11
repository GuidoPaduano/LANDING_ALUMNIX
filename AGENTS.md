# Instrucciones para agentes

Antes de modificar la interfaz, leer y respetar [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md), fuente de verdad para la identidad visual de Alumnix.

- Usar los tokens centralizados en `app/globals.css`, Inter desde `app/layout.tsx` y los componentes compartidos existentes.
- Conservar los SVG originales de `imagenes/`. Usar `components/brand-mark.tsx` para recursos decorativos derivados del isotipo X, sin alterar colores, trazados ni proporciones.
- Mantener responsive, accesibilidad, foco visible y preferencias de movimiento reducido.
- No inventar funcionalidades, estadísticas, testimonios ni representaciones de la interfaz real.
- Respetar el alcance autorizado de la etapa 3: agregar el diferencial después de funcionalidades y la filosofía después de implementación y antes de FAQ. Conservar Hero, carrusel, funcionalidades, comunidad, seguridad y FAQ. No agregar testimonios ni prueba social. No desplegar esta etapa a producción sin autorización posterior del usuario.
- La personalización conceptual de la etapa 3 usa instituciones ficticias claramente identificadas. Limitarla a nombre, logotipo y colores; conservar la estructura del panel existente y distinguirla de las capturas reales.
- Usar `components/product-showcase.tsx` y su carrusel manual `components/product-carousel.tsx` para capturas reales, con catálogo y leyendas en `lib/product-slides.ts`. No activar reproducción automática. El carrusel usa únicamente las seis nuevas capturas Horizonte (calificaciones, inasistencias, bandeja de entrada, calendario, familias y alumnos), excluyendo las vistas anteriores; la móvil es opcional hasta recibir una vista móvil real. No presentar un recorte de escritorio como pantalla móvil. Sin ninguna captura, conservar la presentación ilustrativa identificada. Consultar los recursos y requisitos en `BRAND_GUIDELINES.md`.
- Etapa 4 autorizada: optimizar formulario, validaciones de la API de la landing, notificaciones preparadas, UTM y eventos sin alterar el backend escolar ni su contrato de cinco campos. Consultar `STAGE_4_IMPLEMENTATION.md`. No modificar base de datos, aplicación escolar, DNS, credenciales ni configuración de Zoho/Resend. No activar confirmaciones o reemplazar el flujo de correo sin verificar configuración y versión de producción. No desplegar sin autorización.
- Al finalizar, ejecutar `npm run lint`, `npm run typecheck` y `npm run build`; informar cambios, resultados y pendientes. No realizar envíos de prueba a servicios reales.

- Etapa 5 autorizada: metadatos, Open Graph con activos originales, indexación por entorno, accesibilidad, cabeceras compatibles y correcciones puntuales de rendimiento/seguridad. Consultar `LANDING_AUDIT.md`. No hacer actualizaciones masivas o incompatibles, cambios de infraestructura ni despliegues automáticos. Capturas confirmadas por el usuario como ficticias y autorizadas el 10/12/2026.
