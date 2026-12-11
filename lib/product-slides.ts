import type { ProductSlide } from "@/components/product-carousel"
import grades from "@/imagenes/producto/horizonte-calificaciones.webp"
import attendance from "@/imagenes/producto/horizonte-inasistencias.webp"
import messages from "@/imagenes/producto/horizonte-mensajes.webp"
import calendar from "@/imagenes/producto/horizonte-calendario.webp"
import families from "@/imagenes/producto/horizonte-familias.webp"
import students from "@/imagenes/producto/horizonte-alumnos.webp"

export const productSlides: ProductSlide[] = [
  { title: "Calificaciones", desktop: { src: grades, alt: "Calificaciones de un alumno de Horizonte, con materias, fechas y firmas." } },
  { title: "Inasistencias", desktop: { src: attendance, alt: "Inasistencias de un alumno de Horizonte, con fechas, estados y justificaciones." } },
  { title: "Mensajes · Bandeja de entrada", desktop: { src: messages, alt: "Bandeja de mensajes de Horizonte con búsqueda y listado de conversaciones." } },
  { title: "Calendario", desktop: { src: calendar, alt: "Calendario mensual de Horizonte con eventos de la institución." } },
  { title: "Portal de familias", desktop: { src: families, alt: "Inicio del portal de familias de Horizonte, con próximos eventos y últimos mensajes." } },
  { title: "Portal de alumnos", desktop: { src: students, alt: "Inicio del portal de alumnos de Horizonte, con próximos eventos, resumen de inasistencias y últimos mensajes." } },
]
