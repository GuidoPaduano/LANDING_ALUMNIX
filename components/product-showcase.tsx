import Image from "next/image"
import {
  Bell, CalendarDays, CheckCircle2, ClipboardCheck, GraduationCap,
  LayoutDashboard, Mail, MoreHorizontal,
} from "lucide-react"

import iconColor from "@/imagenes/04_Isotipo_Color.svg"
import { ProductCarousel, type ProductSlide } from "@/components/product-carousel"

export type ProductShowcaseProps = {
  slides?: ProductSlide[]
}

/** Solo pasar capturas reales de Alumnix; sin recursos se conserva la vista ilustrativa. */
export function ProductShowcase({ slides }: ProductShowcaseProps) {
  return (
    <figure className="mx-auto w-full min-w-0 max-w-2xl lg:mx-0">
      {slides?.length ? (
        <>
          <ProductCarousel slides={slides} />
          <figcaption className="sr-only">Capturas reales de la plataforma Alumnix.</figcaption>
        </>
      ) : (
        <>
          <div className="pb-7"><ProductPreview /></div>
          <figcaption className="mt-4 text-center text-xs leading-5 text-muted-foreground">Vista ilustrativa con datos de ejemplo.</figcaption>
        </>
      )}
    </figure>
  )
}

const DEMO_NAMES = ["Mariana", "Santiago", "Valentina", "Lucía", "Tomás", "Marcos", "Matías", "Carolina"]

function getDailyName() {
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return DEMO_NAMES[dayIndex % DEMO_NAMES.length]
}

function ProductPreview() {
  const chart = [38, 56, 43, 72, 61, 82, 74, 91]
  const greetingName = getDailyName()
  const today = new Date()
  const todayLabel = today.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })
  const todayDisplay = todayLabel.charAt(0).toUpperCase() + todayLabel.slice(1)
  return (
    <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
      <div className="overflow-hidden rounded-[1.5rem] border border-brand-white/10 bg-brand-ink p-2 shadow-brand sm:rounded-3xl sm:p-3">
        <div className="overflow-hidden rounded-[1.1rem] bg-secondary sm:rounded-[1.4rem]">
          <div className="flex h-11 items-center justify-between border-b border-border bg-background px-4">
            <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-brand-blue" /><span className="size-2.5 rounded-full bg-brand-pale" /><span className="size-2.5 rounded-full bg-brand-green" /></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Panel institucional</span>
            <Bell className="size-4 text-muted-foreground" />
          </div>
          <div className="flex min-h-[390px] sm:min-h-[450px]">
            <aside className="hidden w-15 shrink-0 flex-col items-center gap-3 border-r border-border bg-background py-5 sm:flex">
              <Image src={iconColor} alt="" className="mb-2 size-8 object-contain" />
              {[LayoutDashboard, GraduationCap, ClipboardCheck, Mail, CalendarDays].map((Icon, index) => <div key={index} className={`grid size-9 place-items-center rounded-xl ${index === 0 ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><Icon className="size-4" /></div>)}
            </aside>
            <div className="min-w-0 flex-1 p-4 sm:p-6">
              <div className="flex items-start justify-between">
                <div><p className="text-xs font-semibold text-primary">{todayDisplay}</p><p className="mt-1 text-lg font-bold text-foreground sm:text-xl">Buen día, {greetingName}</p></div>
                <div className="grid size-9 place-items-center rounded-full bg-accent text-xs font-bold text-primary">DR</div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                {[["Asistencia", "94,8%", "bg-secondary text-primary"], ["Alumnos", "486", "bg-secondary text-primary"], ["Mensajes", "12", "bg-secondary text-primary"]].map(([label, value, style]) => (
                  <div key={label} className="rounded-xl border border-border bg-background p-2.5 shadow-none sm:p-4"><span className={`inline-block rounded-md px-1.5 py-1 text-[8px] font-bold uppercase sm:text-[9px] ${style}`}>{label}</span><p className="mt-2 text-xl font-bold text-foreground sm:text-2xl">{value}</p></div>
                ))}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1.45fr_1fr]">
                <div className="rounded-xl border border-border bg-background p-4 shadow-none">
                  <div className="flex items-center justify-between"><div><p className="text-xs font-bold text-foreground">Asistencia semanal</p><p className="text-[10px] text-muted-foreground">Últimos 8 días</p></div><MoreHorizontal className="size-4 text-muted-foreground" /></div>
                  <div className="mt-4 flex h-28 items-end gap-2">{chart.map((height, index) => <div key={index} className="flex-1 rounded-t bg-accent" style={{ height: `${height}%` }}><div className="h-full rounded-t bg-primary" /></div>)}</div>
                </div>
                <div className="rounded-xl border border-border bg-background p-4 shadow-none">
                  <p className="text-xs font-bold text-foreground">Actividad reciente</p>
                  <div className="mt-3 space-y-3">{["Calificaciones cargadas", "Nuevo comunicado", "Reporte generado"].map((item, index) => <div key={item} className="flex gap-2"><span className={`mt-1 size-2 shrink-0 rounded-full ${["bg-brand-blue", "bg-brand-blue", "bg-brand-green"][index]}`} /><div><p className="text-[10px] font-semibold leading-tight text-foreground">{item}</p><p className="mt-0.5 text-[9px] text-muted-foreground">Hace {index + 1} h</p></div></div>)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-2 hidden items-center gap-3 rounded-2xl border border-border bg-background p-3.5 shadow-brand sm:flex lg:-left-10">
        <span className="grid size-10 place-items-center rounded-xl bg-accent"><CheckCircle2 className="size-5 text-primary" /></span><div><p className="text-xs font-bold text-foreground">Asistencia completa</p><p className="text-[10px] text-muted-foreground">Todos los cursos actualizados</p></div>
      </div>
    </div>
  )
}
