import type { ProductSlide } from "@/components/product-carousel"
import desktop from "@/imagenes/producto/alumnix-escritorio.webp"
import teachers from "@/imagenes/producto/alumnix-docentes.webp"
import families from "@/imagenes/producto/alumnix-familias.webp"
import attendance from "@/imagenes/producto/alumnix-inasistencias.webp"
import grades from "@/imagenes/producto/alumnix-calificaciones.webp"
import messages from "@/imagenes/producto/alumnix-mensajes.webp"
import message from "@/imagenes/producto/alumnix-lectura-mensaje.webp"
import reply from "@/imagenes/producto/alumnix-respuesta-mensaje.webp"
import calendar from "@/imagenes/producto/alumnix-calendario.webp"

export const productSlides: ProductSlide[] = [
  { title: "Calificaciones", desktop: { src: grades, alt: "Vista de notas de un alumno con materias, fechas y calificaciones." } },
  { title: "Inasistencias", desktop: { src: attendance, alt: "Vista de inasistencias de un alumno con fechas, estados y firmas." } },
  { title: "Mensajes · Bandeja de entrada", desktop: { src: messages, alt: "Bandeja de mensajes institucionales con búsqueda y listado de conversaciones." } },
  { title: "Mensajes · Lectura", desktop: { src: message, alt: "Ventana de lectura de un mensaje con acceso al historial y respuesta." } },
  { title: "Mensajes · Respuesta", desktop: { src: reply, alt: "Conversación con un mensaje recibido y el editor de respuesta." } },
  { title: "Calendario", desktop: { src: calendar, alt: "Calendario mensual de eventos de la institución." } },
  { title: "Panel de directivos", desktop: { src: desktop, alt: "Inicio de directivos con navegación institucional, próximos eventos y últimos mensajes." } },
  { title: "Panel de docentes", desktop: { src: teachers, alt: "Inicio de docentes con próximos eventos, accesos rápidos y últimos mensajes." } },
  { title: "Portal de familias", desktop: { src: families, alt: "Inicio de familias con navegación, próximos eventos y últimos mensajes." } },
]
