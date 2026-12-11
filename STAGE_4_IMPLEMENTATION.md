# Etapa 4: captación comercial

## Alcance y estado

Estado al validar la etapa 4: implementación local, anterior al push autorizado posteriormente por el usuario; sin verificación de despliegue en este informe. Se conserva la estructura de dos columnas en escritorio, bloque azul y X original; en móvil se apilan. El boceto orienta el contenido y la disposición de los campos. Se mantienen intactos los contenidos aprobados de las demás secciones, salvo instrumentación de interacciones y enlace condicional de privacidad en el footer. Los ajustes locales anteriores (escudos, datos ficticios y tarjetas de comunidad compactas) también siguen presentes.

## Formulario y contrato

- Obligatorios: nombre, institución, correo. Gmail y otros proveedores son válidos.
- Opcionales: cargo, rango de alumnos, teléfono/WhatsApp, necesidades.
- Validación Zod compartida en navegador y servidor; límites de 120/160/254/40/3000 caracteres para nombre/institución/email/teléfono/mensaje. Listas cerradas para cargo y rangos. El servidor también acepta cantidades numéricas antiguas, sin convertir un rango a una cifra inventada.
- Errores específicos asociados con `aria-describedby` y `aria-invalid`; foco al primer campo incorrecto. Los fallos generales se anuncian y conservan los datos. No se exponen mensajes internos de Django/Resend.
- Bloqueo inmediato mediante ref más botón/fieldset deshabilitados durante el envío. La confirmación reemplaza el formulario solo después de recibir `{ok:true}` del servidor y recibe foco.
- Se mantienen los cinco campos de integración Django: `name`, `school`, `email`, `students`, `message`. Cargo, teléfono, fecha UTC ISO, origen fijo y UTM se incorporan al mensaje interno. `students` contiene el texto del rango; el backend auditado lo convierte a string.
- Antes de reenviar a Django, se escapan los valores para su HTML: la versión auditada interpola campos sin escaping. Esto también representa caracteres especiales como entidades en el texto plano del correo legado. El modo directo escapa exclusivamente la versión HTML.

## Auditoría de correo y alternativas

Se revisó solo en lectura la rama `develop` de `GuidoPaduano/PROYECTO_COMUNICACIONES`, archivos `calificaciones/api_contacto.py` (blob `9799dbff449252ad48637950b052d169f0701497`) y `calificaciones/resend_email.py` (blob `f3b0d79ec7698ff0ddcfeed2a6a60cf54db6252b`). No se modificó la aplicación de gestión escolar. Esa versión envía un único aviso por Resend a `contacto@alumnix.com.ar`, con asunto legado «Consulta desde la landing: …», y no confirma al interesado. No hay una llamada a API de Zoho en ese flujo: el destinatario es el correo corporativo. No se auditó la configuración del buzón ni se confirmó que producción use ese mismo commit.

Configuración mediante `.env.example`:

| Variable | Uso |
| --- | --- |
| `DJANGO_URL` | Backend actual. Se conserva compatibilidad con `NEXT_PUBLIC_DJANGO_URL`, pero se recomienda la variable del servidor. |
| `CONTACT_DELIVERY=django` | Predeterminado. Conserva la notificación existente vía Django. No modifica su asunto. |
| `CONTACT_DELIVERY=resend` | Alternativa preparada: envía el aviso comercial desde esta API con asunto «Nueva solicitud de demo | [Institución]». Sustituye a Django para evitar duplicados. Activar solo tras validar el remitente y decidir explícitamente el cambio de flujo. |
| `CONTACT_CONFIRMATION_ENABLED=true` | Activa la confirmación al interesado después de aceptar el aviso interno. Predeterminado desactivado hasta verificar que producción no confirme ya. |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Solo servidor. Necesarias para la alternativa directa o la confirmación. Usar clave y remitente ya autorizados; no se generaron ni cambiaron credenciales. |
| `NEXT_PUBLIC_PRIVACY_POLICY_URL` | URL HTTPS o ruta local de la política real publicada. Sin valor no se genera enlace ni ruta ficticia. Se configura en build. |

Ambas plantillas incluyen HTML responsive de tablas, texto plano y logo oficial como PNG adjunto inline con CID, derivado del SVG original sin modificarlo. Inter tiene fallback Arial/Helvetica. Confirmaciones responden a `contacto@alumnix.com.ar`; el aviso interno del modo directo permite responder al contacto interesado.

No se duplican avisos internos: los modos son excluyentes. El fallo de la confirmación después de aceptar el lead registra solo `contact_confirmation_failed`, sin datos personales, y conserva el éxito comercial para evitar que el usuario reenvíe la solicitud. No hay cola persistente ni reintento automático de confirmación: revisar ese aviso operativo si se habilita el envío. No se considera entrega al buzón confirmada por aceptar la API.

## Spam, repetición y límites

- Solo JSON, cuerpo limitado a 16 KiB durante lectura, validación de todos los campos, honeypot y rechazo de orígenes ajenos cuando se presenta Origin.
- Límite de 5 intentos por minuto por huella IP y por instancia. No se guardan IP en texto plano ni se registran datos de formularios.
- Idempotencia por petición y payload, protección contra concurrencia y caché de resultados exitosos de 24 h. Solo se guardan hashes, fecha y resultado, no contactos. Capacidad limitada; no crece indefinidamente. Los fallos admiten reintento con la fecha original.
- Resend recibe claves de idempotencia diferentes para correo interno y confirmación.
- Limitación: memoria por instancia, perdida en reinicios y no compartida entre funciones serverless. Las cabeceras IP dependen del proxy. No garantiza entrega exactamente una vez vía Django ante timeouts o entre instancias: el endpoint legado carece de idempotencia. Antes de campañas de volumen, configurar controles del hosting/WAF o almacenamiento distribuido autorizado. No se creó una base comercial ni se cambiaron protecciones de infraestructura.

## UTM y privacidad

Se capturan solo `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, con 120 caracteres por valor, eliminación de controles y etiquetas. Solo memoria durante la visita: sin cookies, localStorage ni sessionStorage. Los enlaces internos conservan la query. Una recarga sin query pierde la atribución; es una decisión de minimización. Las UTM se validan nuevamente en servidor y se envían solo al aviso comercial interno. No forman parte del correo al interesado ni de eventos de analítica. No incluir datos personales en campañas.

Texto informativo junto al botón, sin consentimiento publicitario automático. Falta una política aprobada: identidad/responsable y contacto, finalidades, base aplicable, destinatarios/proveedores y transferencias, conservación, derechos y mecanismo de ejercicio. Definirlos con el responsable legal; no se publican datos ni plazos inventados. Comprobar que la URL real responda antes de configurar el enlace.

## Analítica

Existía `@vercel/analytics` con `<Analytics />` en layout; se conserva. No se instaló GA4, GTM, Meta ni otra herramienta. Los nuevos eventos NO se envían a Vercel ni a servicios externos automáticamente.

`lib/conversion-events.ts` centraliza estos nueve eventos en el bus del navegador `alumnix:conversion`:

| Evento | Disparador |
| --- | --- |
| `demo_cta_click` | Enlace comercial hacia contacto, incluida navegación por teclado |
| `product_cta_click` | Enlace secundario hacia funcionalidades |
| `product_screenshot_expand` | Apertura de captura desde el carrusel |
| `institution_theme_change` | Cambio efectivo de identidad ficticia |
| `faq_expand` | Apertura de una pregunta, sin registrar cierres |
| `form_start` | Primera edición de campos, una vez por formulario |
| `form_submit` | Intento válido de envío; no es una conversión |
| `form_success` | Confirmación explícita de aceptación por el servidor; única conversión comercial |
| `form_error` | Validación, servidor o red; sin detalle privado |

Metadatos permitidos: ubicación, identificador de elemento y tipo de interacción, con listas cerradas. No URL completa, texto del elemento, correo, nombres, teléfono, contenido de campos ni UTM. Sin colas ni almacenamiento de eventos. No pueden contarse sesiones o campañas solo con este bus.

### Conectar herramientas posteriormente

1. Resolver privacidad/consentimiento y definir el proveedor, finalidad e identificadores reales. La revisión del tracking Vercel preexistente también corresponde al responsable.
2. Cargar el SDK/adaptador del proveedor únicamente cuando esté autorizado; instalar un solo listener y retirarlo al desmontar o revocar consentimiento.
3. Escuchar `window.addEventListener('alumnix:conversion', handler)`; usar exclusivamente `event.detail.name`, `location`, `element`, `interaction`. Nunca leer formularios/URL desde el adaptador.
4. GA4: mapear a `gtag('event', name, metadatos)` y marcar solo `form_success` como evento clave. Google Ads: usar `form_success` con los IDs reales de cuenta y etiqueta. Meta: mapear solo `form_success` a Lead una vez habilitado consentimiento. En GTM, usar un único `dataLayer.push` desde ese mismo listener, en lugar de agregar además llamadas directas. No activar simultáneamente adaptadores que dupliquen una conversión.
5. Desactivar medición automática de formularios o reglas de clic equivalentes cuando dupliquen estos eventos. Verificar red y depuración con datos ficticios antes de campañas.

La implementación no establece si una campaña o configuración cumple requisitos legales: estos deben resolverse antes de activar tracking no esencial.

## Pruebas

`npm test` usa Node test, TypeScript y Zod ya instalados; no agrega dependencias. Todos los fetch de las pruebas están simulados: no salen correos ni datos a servicios reales.

Cubre validación, correo Gmail, opcionales, contratos y escaping, éxito/fallo de integración, protección contra falso éxito, JSON/origen/tamaño/honeypot, concurrencia, reintentos, límite por instancia, UTM, contenido de plantillas, modo Resend excluyente y privacidad de los nueve eventos. Se ejecutan además lint, typecheck y build. La revisión visual y de teclado se realiza en navegador local con resoluciones móvil/tablet/escritorio; los estados simulados no validan entrega real.

Antes de producción: confirmar versión del backend, remitente Resend autorizado, variables y ausencia de confirmación duplicada; aprobar política y estrategia de consentimiento; configurar límites de infraestructura si se espera tráfico de campañas. No se cambió DNS, SPF, DKIM, DMARC, buzón Zoho ni claves. No se verificó entrega real ni bandeja de entrada.

## Archivos de esta implementación

Creados:
- `lib/contact.ts`: datos, selectores, validación, UTM y adaptación al contrato anterior.
- `lib/contact-delivery.ts`, `lib/contact-email.ts`, `lib/contact-guard.ts`: entrega, plantillas, límites e idempotencia.
- `lib/assets/email-logo.ts`: PNG inline del logotipo original para correo.
- `lib/conversion-events.ts`, `components/conversion-observer.tsx`: bus local y observación de CTA/FAQ.
- `components/privacy-note.tsx`: texto de datos y enlace condicional.
- `tests/contact.test.cjs`, `.env.example`, `STAGE_4_IMPLEMENTATION.md`.

Modificados:
- `app/_contact-section.tsx`, `app/api/contacto/route.ts`: formulario y API de la landing.
- `app/page.tsx`: montaje del observador y privacidad condicional del pie; no cambia el Hero, funcionalidades, seguridad, implementación ni FAQ.
- `app/_header.tsx`: menú móvil superpuesto para evitar que el cierre altere la posición del ancla de contacto.
- `components/product-carousel.tsx`, `components/personalization-preview.tsx`: solo instrumentación de interacciones en esta etapa; se conservan los escudos y ejemplos locales aprobados anteriormente.
- `package.json`: comando `npm test`; sin cambios de dependencias ni lockfile.
- `AGENTS.md`, `BRAND_GUIDELINES.md`: alcance autorizado y documentación.

## Resultados locales

- Build, lint y typecheck: aprobados. Se preservó fuera del proyecto el caché `.next` anterior al detectar duplicados de tipos generados por el sistema de archivos; no se desactivó ninguna comprobación. Persisten los avisos anteriores de datos Baseline, deprecación de Node y runtime Edge de Open Graph.
- `npm test`: 13 pruebas aprobadas, íntegramente simuladas.
- Navegador: formulario en escritorio y tablet de 768 px, estados e interacción móvil de 320 px; sin desbordamiento horizontal a 320 ni 768 px. Validaciones obligatorias anunciadas/asociadas, recorrido con Tab, campos bloqueados durante envío, error conservando datos y confirmación sustituyendo el formulario.
- Se observaron los nueve eventos reales del navegador con datos ficticios: una conversión tras el éxito simulado y ninguna tras clic, validación o fallo. Se verificaron UTM en el payload simulado y su conservación al navegar por anclas.
- Comparación de fuentes: Hero, funcionalidades, seguridad, implementación y FAQ intactos; SVG originales y dependencias intactos.
- No se enviaron correos reales, ni se validó producción, ni se hizo push/despliegue.

Referencias de implementación del proveedor: [envío de correo Resend](https://resend.com/docs/api-reference/emails/send-email) e [idempotencia](https://resend.com/docs/dashboard/emails/idempotency-keys). Las claves del proveedor se conservan 24 h; eso no convierte la caché local del modo Django en una garantía distribuida.

## Diagnóstico operativo del fallo de contacto

La API conserva el mismo flujo y la respuesta pública genérica. `lib/contact-delivery.ts` registra `contact_delivery_failed` con un código cerrado: `django_url_missing`, `django_url_invalid`, `django_connection_failed`, `django_timeout`, `django_http_error`, `django_acknowledgement_missing`, `resend_configuration_missing` o `resend_delivery_failed`. Solo agrega el estado HTTP cuando existe; no registra contactos, payload, URL, claves, cuerpos ni mensajes de error del proveedor. Los errores de red dejan de perderse silenciosamente dentro del control de idempotencia. No se agregan reintentos ni envíos adicionales.

Estos registros permiten distinguir configuración de Vercel, conexión y respuesta del backend en un intento autorizado. Un `django_http_error` con estado 502 indica rechazo del backend, pero requiere sus logs para determinar si lo causó Resend u otra dependencia. La confirmación sigue deshabilitada por defecto; no se modifica Railway, Celery, base de datos, Zoho ni Resend. La prueba del diagnóstico usa exclusivamente fetch simulado.
