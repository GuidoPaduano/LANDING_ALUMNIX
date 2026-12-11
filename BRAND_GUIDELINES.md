# Identidad visual de Alumnix

## Alcance y posicionamiento

Alumnix es una empresa tecnológica SaaS para instituciones educativas. La landing se dirige principalmente a directivos, propietarios y representantes legales. Su identidad debe transmitir innovación, confianza, simplicidad, profesionalismo y cercanía con la comunidad educativa.

La primera etapa consolidó el sistema visual y la segunda optimizó el Hero y la presentación del producto. La etapa 3 agrega exclusivamente el diferencial después de funcionalidades y el bloque de filosofía después de implementación y antes de FAQ. Conserva el Hero, el carrusel, las funcionalidades, comunidad, seguridad, FAQ, rutas y formulario. No incorpora funcionalidades nuevas, estadísticas ni testimonios. La aplicación de gestión escolar y el backend quedan fuera del alcance.

## Fuente de verdad y arquitectura

- `app/globals.css`: paleta oficial, variables semánticas, mapeo a Tailwind 4, tipografía, foco y movimiento reducido.
- `app/layout.tsx`: carga de Inter con `next/font/local`, rango 400–800 y `display: swap`. El archivo se incluye en el proyecto y se sirve desde Next, sin descargar fuentes de Google durante el build ni la visita.
- `app/fonts/InterVariable.woff2`: fuente oficial obtenida del [repositorio de Inter](https://github.com/rsms/inter/blob/master/docs/font-files/InterVariable.woff2), sin modificaciones. Licencia SIL Open Font License 1.1 incluida en `app/fonts/OFL.txt`. Usar únicamente los pesos corporativos definidos abajo, aunque el archivo sea variable.
- `components/ui/`: botones, campos, tarjetas y acordeón compartidos. Priorizar sus variantes antes de introducir estilos individuales.
- `components/brand-mark.tsx`: uso exclusivamente decorativo de los SVG originales del isotipo.
- `components/product-showcase.tsx`: presentación reutilizable del producto. Acepta un listado de capturas reales con título, escritorio y móvil opcional como imágenes estáticas de Next; sin capturas, conserva la vista previa anterior y la identifica como ilustrativa.
- `imagenes/`: originales de marca. No modificar sus trazados, tipografía, colores ni proporciones.

## Paleta oficial

| Token CSS / utilidad Tailwind | Color | Uso |
| --- | --- | --- |
| `--brand-white` / `brand-white` | `#FFFFFF` | Fondo principal y texto sobre superficies oscuras |
| `--brand-ink` / `brand-ink` | `#090B1B` | Títulos, texto principal y fondos oscuros |
| `--brand-electric` / `brand-electric` | `#1551E5` | Acciones principales, foco y mensajes destacados |
| `--brand-ice` / `brand-ice` | `#F3F7FF` | Fondos secundarios |
| `--brand-slate` / `brand-slate` | `#5B667D` | Texto secundario sobre fondos claros |
| `--brand-pale` / `brand-pale` | `#DDF0F2` | Superficies complementarias y texto secundario sobre fondos oscuros |
| `--brand-blue` / `brand-blue` | `#438DCA` | Identidad gráfica |
| `--brand-green` / `brand-green` | `#98C31E` | Acentos gráficos puntuales |

Usar preferentemente los roles `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `bg-secondary`, `bg-accent`, `border-border` y `border-input`. Estos roles apuntan a la paleta oficial. Los bordes y la sombra sutil derivan de la paleta mediante `color-mix`; no agregar colores locales ni escalas de Tailwind ajenas a la marca.

Los SVG contienen colores originales como `#418dcc`, `#8dc044`, `#97c21d` y `#131b2f`. Son una excepción explícita: conservarlos, aunque difieran de los tokens corporativos.

El rojo `--destructive: #B42318` es una excepción semántica reservada a errores y acciones destructivas; no usarlo como decoración. Los errores deben incluir texto explicativo, sin depender exclusivamente del color.

El azul Alumnix y el verde son acentos gráficos: no usarlos para texto pequeño sobre blanco ni para botones con texto blanco. Mantener contraste de al menos 4.5:1 en texto normal y 3:1 en texto grande y controles. En secciones oscuras, usar blanco y celeste pálido para asegurar legibilidad.

## Tipografía

Inter es la familia principal de toda la interfaz de la landing, incluidos botones y campos. `font-sans`, `font-title` y `section-title` comparten la variable `--font-inter`. No sustituir el logotipo por texto escrito con Inter.

| Peso | Uso |
| --- | --- |
| 400 Regular | Párrafos y textos generales |
| 500 Medium | Botones, etiquetas, navegación y subtítulos secundarios |
| 600 SemiBold | Titulares principales |
| 700 Bold | Encabezados de tarjetas y mensajes destacados |
| 800 ExtraBold | Uso excepcional en titulares de impacto; no se aplica por defecto |

- H1: escala existente de 36 px a 64 px, interlineado `1.08` y tracking `-0.04em`.
- H2: `section-title`, escala de 30 px a 48 px, peso 600, interlineado `1.08` y tracking `-0.04em`. En el panel de contacto se limita a 36 px por el ancho disponible.
- Encabezados de tarjetas: 18–24 px según su nivel, peso 700.
- Texto general: 16 px; introducciones: 18 px con interlineado de 32 px.
- Campos: 16 px también en móvil. Etiquetas y botones: peso 500.
- Mantener las escalas responsive y el orden semántico H1 → H2 → H3.

## Componentes, espaciado y superficies

- Acciones principales: azul eléctrico, texto blanco, peso 500 y forma redondeada. Hover discreto; estados de foco y deshabilitado visibles.
- Acciones secundarias: borde visible o superficie clara. Sobre azul tinta, mantener texto blanco y borde claro.
- Campos: fondo blanco, borde de mayor contraste que las tarjetas, radio de 12 px y foco azul. Conservar etiquetas asociadas, validaciones y estados de envío.
- Tarjetas: bordes finos y radio habitual de 16 px; contenedores destacados, hasta 24 px. La vista previa del producto conserva sus radios anidados existentes.
- Sombra: `shadow-brand`, solo cuando aporte separación. Evitar sombras intensas, resplandores, elevaciones al pasar el cursor y efectos tridimensionales.
- Conservar la retícula y los espaciados existentes: contenedor máximo de 1280 px, márgenes laterales de 20/32 px y secciones de 80/112 px. El Hero conserva sus espaciados propios.
- Superficies planas y limpias. Evitar degradados decorativos, arcoíris de tarjetas y adornos que compitan con el contenido. Los iconos existentes acompañan funciones concretas.

Las tarjetas de roles comparten un único renderizado: padding de 20 px, ícono en superficie de 48 px, título de 20 px en Bold y descripción de 16 px con interlineado de 24 px. Separar ícono/título por 16 px y título/texto por 8 px. Usar las descripciones breves aprobadas para reducir los saltos de línea y mantener una composición compacta. Mantener descripciones de extensión similar, sin truncarlas ni fijar alturas que puedan cortar el contenido. Igualar las filas según su contenido con `auto-rows-fr`. Presentar los seis roles en dos filas de tres desde `sm`, usando una cuadrícula de seis columnas con dos columnas por tarjeta para mantener anchos iguales; en móvil se apilan. La tarjeta «Maestra integradora» usa la descripción «Acompañá a los alumnos que necesitan apoyo adicional en su trayectoria escolar.» y permite que el título ocupe dos líneas sin truncarlo; presentar el texto introductorio junto a las tarjetas desde `xl` para evitar comprimirlas en tablets.

La sección de seguridad usa `components/security-core.tsx` y su CSS Module: “Núcleo de protección Alumnix”, integrado directamente sobre azul hielo, sin tarjeta general ni fondo oscuro. Mantiene la X original a color mediante `BrandMark`, inmóvil y sin deformaciones. La superficie circular blanco/celeste pálido es una excepción expresamente autorizada al criterio general de evitar degradados. Dos anillos finos, cuatro conexiones discontinuas y los nodos Accesos, Conexiones, Actividad y Respaldos acompañan el núcleo. No repetir roles ni agregar afirmaciones de seguridad. Conservar el título, la descripción, los cuatro beneficios y las dos columnas existentes.

Solo en este recurso se autorizan animaciones sutiles: giro del anillo discontinuo (100 s), puntos azules/verdes sobre las conexiones (7 s) y pulsación del borde de los nodos (8 s). El isotipo no se anima. Usar únicamente CSS, sin dependencias ni ciclos JavaScript; incluir pausa manual y desactivar completamente las animaciones con `prefers-reduced-motion: reduce`. Los SVG originales no se modifican. El recurso es conceptual, no una interfaz ni una certificación.

## Isotipo X y logotipo

Usar exclusivamente `04_Isotipo_Color.svg` y `06_Isotipo_Blanco.svg` desde `BrandMark`. El encabezado usa el logotipo vectorial `07_Logotipo_Reducido_Sin_Eslogan.svg`; no reconstruir su tipografía. La vista previa y el pie usan el isotipo original a color como imagen de marca.

```tsx
import { BrandMark } from "@/components/brand-mark"

<div className="relative overflow-hidden bg-secondary">
  <BrandMark className="absolute -right-32 -top-20 w-[32rem] opacity-[0.06]" />
  <div className="relative">Contenido de la sección</div>
</div>
```

Para un fondo oscuro o azul eléctrico, usar `variant="white"`. Ajustar el ancho y la ubicación del contenedor; la altura de la imagen es automática. Se permite ampliar, recortar parcialmente desde un padre con `overflow-hidden`, repetir la pieza original y aplicar transparencia al conjunto. Cualquier patrón diagonal futuro debe repetir el SVG original completo, sin reconstruir sus partes.

No deformar, redibujar, inclinar, recolorear con filtros, aplicar perspectiva ni reemplazar el isotipo por una letra X. No usar imágenes generadas por IA para representar la marca o la interfaz real del producto.

`BrandMark` es estático, no interactivo, tiene `aria-hidden="true"`, imagen con `alt=""` y `pointer-events: none`. Nunca debe comunicar información esencial. Para un logotipo identificativo usar una imagen con texto alternativo adecuado, fuera de este componente. Evitar que los recortes produzcan desbordamiento horizontal o cubran controles.

## Accesibilidad y movimiento

- Mantener foco visible en enlaces, botones y campos, navegación con teclado y etiquetas del formulario.
- Respetar `prefers-reduced-motion`: no hay desplazamiento suave en modo reducido; se minimizan transiciones y animaciones, incluidas las del acordeón.
- No incorporar animación automática al recurso de marca.
- Comprobar móvil y escritorio, ampliación de texto, contraste y ausencia de desbordamientos después de cada cambio visual.

## Voz de marca

Usar una voz profesional, moderna, cercana y confiable, con voseo rioplatense: “Solicitá”, “Conocé”, “Centralizá”, “Contanos”. Explicar beneficios concretos con frases claras. Evitar tecnicismos innecesarios, promesas exageradas, presión comercial y estética o lenguaje infantil.

No inventar capacidades, métricas ni testimonios. La vista previa HTML y sus datos ya existían antes de esta etapa; no tratarlos como métricas comerciales verificadas ni como captura real. Cualquier futura sustitución requiere recursos reales validados por Alumnix.

## Límites y validación

No modificar el backend escolar, base de datos, configuración de Zoho/Resend, rutas ni aplicación de gestión escolar. La etapa 4 permite optimizar la API de contacto de esta landing y preparar correo con el proveedor actual, sin cambios de infraestructura. Mantener `/api/contacto` y su compatibilidad con el backend. La etapa 4 autoriza los nuevos campos opcionales y validaciones documentados en `STAGE_4_IMPLEMENTATION.md`, conservando el contrato Django de cinco campos.

Antes de entregar cambios ejecutar `npm run lint`, `npm run typecheck` y `npm run build`. En pruebas del formulario, usar un servicio local simulado o verificar el error de servicio sin configuración; no enviar solicitudes de prueba a destinatarios reales.

La etapa 3 autoriza únicamente las dos nuevas secciones descritas abajo. No agregar prueba social, testimonios, logos de clientes, estadísticas ni placeholders para esos recursos. La etapa 5 autoriza renovar `app/opengraph-image.tsx` con los originales de marca, sin rediseñar las secciones aprobadas. No desplegar la etapa 3 a producción sin una autorización posterior.

## Hero y presentación del producto: etapa 2

La navegación mantiene el logotipo original y el encabezado fijo. La acción principal es “Solicitá una demo”, con flecha, azul eléctrico, texto blanco y forma redondeada; dirige a `#contacto`. En móvil está destacada dentro del menú.

El Hero presenta la etiqueta “SOFTWARE DE GESTIÓN EDUCATIVA”, el titular “Toda tu institución. Conectada en un solo lugar.” con la segunda frase en azul eléctrico y el texto descriptivo aprobado. Conserva Inter SemiBold, tracking `-0.04em`, interlineado `1.08` y los tres beneficios existentes. Las acciones son “Solicitá una demo” (`#contacto`) y “Ver cómo funciona” (`#funcionalidades`); no usar videos ficticios ni enlaces vacíos.

`ProductShowcase` acepta la propiedad opcional `slides`, un listado de `ProductSlide` definido en `lib/product-slides.ts`. Cada entrada requiere un `title` que identifica la sección real y `desktop` con `src` (importación estática) y `alt` descriptivo; admite `mobile` opcional con la misma estructura. Un listado vacío o ausente conserva la vista ilustrativa identificada. No recrear una pantalla móvil ficticia ni presentar un recorte de escritorio dentro del teléfono.

`components/product-carousel.tsx` muestra las capturas en un carrusel manual con Embla, dependencia ya existente. Incluye botones anterior/siguiente y leyenda de la sección debajo de cada captura, sin contador visible, además de gestos táctiles y teclas izquierda/derecha, Inicio/Fin. Debajo de la leyenda se incluye un punto interactivo por captura, sin números: el activo es azul eléctrico y crece de 8 a 12 px. Cada botón tiene un área táctil de 44 × 44 px, nombre accesible, foco visible y `aria-current` en el seleccionado. Se sincronizan con flechas, gestos y teclado. La transición de tamaño/color dura 200 ms y se desactiva con movimiento reducido. El foco permanece en el control y el cambio de leyenda se anuncia de forma discreta a lectores de pantalla. No hay avance automático ni animación programática; la navegación por botones es inmediata y compatible con movimiento reducido. Solo se precarga la primera imagen; las restantes usan carga diferida de Next.

Cada captura se puede ampliar mediante el botón sobre la imagen. `components/product-image-dialog.tsx` usa el diálogo modal de Radix ya instalado: incluye título, cierre visible, cierre por Escape o clic fuera, bloqueo del fondo, foco contenido y devolución del foco a la captura que lo abrió. La imagen se ajusta a la ventana sin deformarse; “Acercar” permite verla a sus dimensiones originales y recorrerla con desplazamiento horizontal y vertical. Solo se carga la versión ampliada al abrirla. No agregar animaciones ni contadores visibles a esta vista. Las diapositivas inactivas son inertes para evitar que sus controles entren en la navegación por teclado.

El marco de escritorio adopta la proporción original de cada captura mediante sus dimensiones estáticas. La imagen se muestra completa, sin estirarla, recortarla ni dejar franjas entre la captura y el marco. La fila del carrusel reserva la altura de la captura más alta para mantener estables los controles al navegar. Con una captura móvil real se activa el marco superpuesto para esa diapositiva. Sin captura móvil no se reserva espacio para el teléfono.

El carrusel activo usa exclusivamente las seis nuevas capturas `CAPTURA HORIZONTE…`, según la selección explícita del usuario. El orden es: Calificaciones; Inasistencias; Mensajes · Bandeja de entrada; Calendario; Portal de familias; Portal de alumnos. No incluir las vistas anteriores de lectura/respuesta, directivos o docentes, ni acceso. Las leyendas describen únicamente las vistas presentes.

Se convierten a WebP sin pérdida, conservando los PNG originales intactos, sin recortes, reescalado ni deformaciones. Se verificó igualdad de píxeles entre cada PNG y su WebP. El marco usa la proporción de cada archivo y `object-contain` muestra cada captura completa, sin franjas de fondo alrededor de la imagen.

| WebP activo en `imagenes/producto/` | PNG original en `imagenes/` | Dimensiones |
| --- | --- | --- |
| `horizonte-calificaciones.webp` | `CAPTURA HORIZONTE NOTAS.png` | 3367 × 1735 |
| `horizonte-inasistencias.webp` | `CAPTURA HORIZONTE INASISTENCIAS.png` | 3394 × 1741 |
| `horizonte-mensajes.webp` | `CAPTURA HORIZONTE BANDEJA DE ENTRADA.png` | 3403 × 1743 |
| `horizonte-calendario.webp` | `CAPTURA HORIZONTE CALENDARIO.png` | 3386 × 1772 |
| `horizonte-familias.webp` | `CAPTURA HORIZONTE DASHBOARD PADRE.png` | 3389 × 1746 |
| `horizonte-alumnos.webp` | `CAPTURA HORIZONTE DASHBOARD ALUMNO.png` | 3397 × 1767 |

Las siguientes capturas antiguas se conservan como archivo y ya no están importadas por el carrusel:

| Archivo WebP | Hora de la captura original del 09/12/2026 | Recorte original (x, y, ancho, alto) |
| --- | --- | --- |
| `alumnix-escritorio` | 3.48.56 p. m. | 0, 312, 3420, 1740 |
| `alumnix-docentes` | 3.49.33 p. m. | 0, 312, 3420, 1740 |
| `alumnix-familias` | 3.50.08 p. m. | 0, 312, 3420, 1740 |
| `alumnix-inasistencias` | 3.50.26 p. m. | 0, 312, 3420, 1740 |
| `alumnix-calificaciones` | 3.50.37 p. m. | 0, 312, 3420, 1740 |
| `alumnix-mensajes` | 3.50.57 p. m. | 0, 312, 3420, 1740 |
| `alumnix-lectura-mensaje` | 3.51.03 p. m. | 0, 312, 3420, 1460 |
| `alumnix-respuesta-mensaje` | 3.51.08 p. m. | 0, 312, 3420, 1460 |
| `alumnix-calendario` | 3.51.24 p. m. | 0, 312, 3420, 1740 |

Los recortes excluyen barras del sistema/navegador y el extremo inferior con el control de desarrollo. En lectura y respuesta se excluye además la franja inferior con las miniaturas del sistema; la vista de respuesta termina antes del botón de envío. No se redibuja, reescala, retoca ni genera la interfaz.

Requisitos de recursos:

| Archivo propuesto | Contenido | Dimensiones recomendadas |
| --- | --- | --- |
| `imagenes/producto/horizonte-*.webp` (integrados) | Las seis vistas Horizonte aportadas por el usuario | Dimensiones originales de la tabla anterior; servidas a tamaños responsive mediante Next |
| `imagenes/producto/alumnix-movil.png` | Una vista móvil real, preferentemente del portal de familias | 390 × 844 px o superior manteniendo la proporción vertical; se recomienda 780 × 1688 px |

Usar PNG o WebP, interfaz nítida, una pantalla por archivo y sin barras del navegador, escritorio del sistema operativo ni marcos de dispositivos añadidos. Mantener las proporciones originales; las dimensiones anteriores son recomendaciones, no una orden de deformar o recortar las capturas. Utilizar una institución de demostración con datos ficticios y sin información personal. No acceder ni modificar la aplicación de gestión escolar para obtenerlas.

Cuando llegue la captura móvil, importarla en `lib/product-slides.ts` y agregar `mobile: { src: mobile, alt: "Descripción de la vista móvil real recibida" }` a la diapositiva correspondiente.

El componente usa `next/image`, ancho responsive, marcos discretos y una vista móvil opcional superpuesta dentro del contenedor. No agrega dependencias. Revisar nuevamente la composición con las capturas definitivas en 320, 390, 768, 1024, 1440 y 1920 px, especialmente si su relación de aspecto difiere de la recomendada.


## Diferenciación y filosofía: etapa 3

- `components/brand-difference-section.tsx`: composición editorial sobre blanco, con la etiqueta “El diferencial Alumnix”, titular compacto con la segunda frase azul eléctrico, descripción y tres argumentos numerados. Usar separadores finos, sin repetir la cuadrícula de funcionalidades.
- `components/personalization-preview.tsx`: demostración ilustrativa basada en la estructura del panel real de directivos (navegación lateral, encabezado, próximos eventos y últimos mensajes). Permite seleccionar tres identidades ficticias: Instituto Horizonte, Colegio del Sur y Escuela Río Claro. Sus emblemas son pequeños escudos ficticios creados con SVG en el componente, no logos de clientes ni variaciones del logo de Alumnix. El panel incluye dos eventos y dos mensajes de ejemplo, identificados como ficticios; no agregar funcionalidades ni métricas. Solo cambian nombre, emblema y colores; no presentar métricas ni capacidades nuevas.
- Por indicación del usuario, omitir la leyenda inferior extensa de la vista de personalización. Conservar las referencias existentes «Elegí una identidad de ejemplo» y «Datos de ejemplo» dentro del recurso. Las selecciones son botones nativos con `aria-pressed`, foco visible y anuncio discreto del nombre elegido. No usar avance automático; las transiciones de color respetan la reducción de movimiento global. Usar exclusivamente la paleta corporativa y mantener contraste en las tres variantes.
- `components/brand-philosophy-section.tsx`: bloque editorial de altura moderada, fondo azul tinta, título blanco y acentos verdes. Mantener los textos aprobados y usar la X blanca original mediante `BrandMark`, estática, con transparencia y recorte desde el contenedor. Sin tarjetas ni iconografía decorativa.
- Insertar únicamente `<BrandDifferenceSection />` entre funcionalidades y comunidad, y `<BrandPhilosophySection />` entre implementación y FAQ. Las secciones existentes y los recursos originales deben conservarse intactos.
- Esta etapa se prepara y valida localmente; realizar push a la rama de producción o despliegue únicamente con autorización posterior del usuario.

## Captación comercial: etapa 4

Conservar dos columnas en escritorio, bloque azul y X original; apilar en móvil. Formulario con tres obligatorios (nombre, institución y correo) y cuatro opcionales claramente identificados (cargo, rango de alumnos, teléfono y necesidades). Usar selectores nativos accesibles, campos de 48 px, texto de 16 px y padding de 24/40 px. CTA «Solicitar mi demo». Mensajes específicos asociados a campos; estado de envío sin duplicados; confirmación integrada solo después de aceptación del servidor, sin promesas de respuesta. No cambiar el contenido de las demás secciones por esta etapa.

Consultar `STAGE_4_IMPLEMENTATION.md` para contratos, pruebas, variables, alcance auditado de correos y pendientes. La referencia de privacidad enlaza únicamente una política real configurada. Eventos centralizados sin datos personales y sin activar nuevos proveedores, cookies, píxeles o seguimiento publicitario. UTM en memoria y exclusivamente en notificación interna. No desplegar sin autorización posterior.

## Calidad técnica y Open Graph: etapa 5

Imagen de 1200 × 630 px, fondo azul tinta, logo invertido original `08_Logotipo_Invertido_Color.svg`, X blanca original con transparencia, acentos verdes y textos aprobados. Renderizar localmente con `next/og`, sin IA ni fuentes externas en runtime. `app/fonts/Inter-SemiBold.ttf` es una instancia estática de peso 600 derivada de la fuente variable oficial local, solo para la imagen; no cambia la fuente de la landing. Mantener su licencia OFL.

Dominio canónico confirmado: `https://www.alumnix.com.ar`; conservar la redirección externa existente desde el dominio sin www. Los previews/desarrollo usan noindex y robots restrictivo; producción Vercel usa indexación pública. No modificar DNS ni dominios. Auditar WCAG 2.2 AA como referencia sin declarar conformidad integral por puntuaciones automáticas. Registrar resultados reales, límites y pendientes en `LANDING_AUDIT.md`.
