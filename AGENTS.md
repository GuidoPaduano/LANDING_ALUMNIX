# Instrucciones para agentes

Antes de modificar la interfaz, leer y respetar [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md), fuente de verdad para la identidad visual de Alumnix.

- Usar los tokens centralizados en `app/globals.css`, Inter desde `app/layout.tsx` y los componentes compartidos existentes.
- Conservar los SVG originales de `imagenes/`. Usar `components/brand-mark.tsx` para recursos decorativos derivados del isotipo X, sin alterar colores, trazados ni proporciones.
- Mantener responsive, accesibilidad, foco visible y preferencias de movimiento reducido.
- No inventar funcionalidades, estadísticas, testimonios ni representaciones de la interfaz real.
- Respetar el alcance autorizado de la etapa 2: optimizar el contenido del Hero y la presentación del producto, conservando las dos columnas, el fondo azul hielo y BrandMark. No agregar secciones de diferenciación comercial, testimonios ni prueba social.
- Usar `components/product-showcase.tsx` y su carrusel manual `components/product-carousel.tsx` para capturas reales, con catálogo y leyendas en `lib/product-slides.ts`. No activar reproducción automática. Las nueve capturas de escritorio están integradas, excluyendo la pantalla de acceso; la móvil es opcional hasta recibir una vista móvil real. No presentar un recorte de escritorio como pantalla móvil. Sin ninguna captura, conservar la presentación ilustrativa identificada. Consultar los recursos y requisitos en `BRAND_GUIDELINES.md`.
- No modificar backend, base de datos, integraciones con Zoho o Resend, rutas, contrato del formulario ni aplicación de gestión escolar.
- Al finalizar, ejecutar `npm run lint`, `npm run typecheck` y `npm run build`; informar cambios, resultados y pendientes. No realizar envíos de prueba a servicios reales.
