"use client"

import { useId, useState } from "react"
import { BookOpen, CalendarDays, FileText, LayoutDashboard, Mail, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { recordConversionEvent } from "@/lib/conversion-events"

const identities = [
  { key: "horizonte", short: "Horizonte", name: "Instituto Horizonte", sidebar: "bg-brand-electric text-brand-white", accent: "bg-brand-electric", emblem: "text-brand-white" },
  { key: "sur", short: "Del Sur", name: "Colegio del Sur", sidebar: "bg-brand-ink text-brand-white", accent: "bg-brand-green", emblem: "text-brand-green" },
  { key: "rio", short: "Río Claro", name: "Escuela Río Claro", sidebar: "bg-brand-pale text-brand-ink", accent: "bg-brand-blue", emblem: "text-brand-ink" },
] as const

const navigation = [
  { label: "Inicio", icon: LayoutDashboard },
  { label: "Cursos", icon: BookOpen },
  { label: "Calendario", icon: CalendarDays },
  { label: "Reportes", icon: FileText },
  { label: "Mensajes", icon: Mail },
  { label: "Documentación", icon: FileText },
  { label: "Perfil", icon: UserRound },
]

/** Escudos originales de ejemplo, exclusivos de estas instituciones ficticias. */
function InstitutionalCrest({ variant }: { variant: (typeof identities)[number]["key"] }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className="h-full w-full" aria-hidden="true" focusable="false">
      <path d={variant === "sur" ? "M5 5h38v24c0 12-11 19-19 23C16 48 5 41 5 29V5Z" : variant === "rio" ? "M24 3 43 10v19c0 11-9 19-19 24C14 48 5 40 5 29V10L24 3Z" : "M24 3c7 4 13 5 19 5v20c0 12-10 20-19 25C15 48 5 40 5 28V8c6 0 12-1 19-5Z"} fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      {variant === "horizonte" ? (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 25a8 8 0 0 1 16 0M12 27h24M24 12v3M13 17l2 2M35 17l-2 2" />
          <path d="M13 33c4-1 7 0 11 2 4-2 7-3 11-2v9c-4-1-7 0-11 2-4-2-7-3-11-2v-9ZM24 35v9" />
        </g>
      ) : variant === "sur" ? (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m24 13 2.5 6.5L33 22l-6.5 2.5L24 31l-2.5-6.5L15 22l6.5-2.5L24 13Z" />
          <path d="M13 35h22M17 40h14M21 45h6" />
        </g>
      ) : (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 16c4-1 7 0 11 2 4-2 7-3 11-2v12c-4-1-7 0-11 2-4-2-7-3-11-2V16ZM24 18v12" />
          <path d="M13 36c4-4 7 4 11 0s7 4 11 0M16 42c3-3 5 3 8 0s5 3 8 0" />
        </g>
      )}
    </svg>
  )
}

/** Representación ilustrativa basada en el panel real; las identidades son ficticias. */
export function PersonalizationPreview() {
  const [selected, setSelected] = useState(0)
  const previewId = useId()
  const identity = identities[selected]

  return (
    <figure className="min-w-0">
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-foreground">Elegí una identidad de ejemplo</legend>
        <div className="flex flex-wrap gap-2">
          {identities.map((item, index) => (
            <Button key={item.key} type="button" variant={selected === index ? "default" : "outline"} className="px-4" aria-pressed={selected === index} aria-controls={previewId} aria-label={`Mostrar identidad ficticia: ${item.name}`} onClick={() => { if (selected !== index) { setSelected(index); recordConversionEvent("institution_theme_change", { location: "diferencial", element: `theme-${index}`, interaction: "change" }) } }}>
              {item.short}
            </Button>
          ))}
        </div>
      </fieldset>

      <div id={previewId} data-identity={identity.key} className="mt-5 overflow-hidden rounded-2xl border border-border bg-background shadow-brand">
        <div className={cn("h-1.5 transition-colors duration-300", identity.accent)} aria-hidden="true" />
        <div className="grid min-h-[330px] grid-cols-[3.5rem_minmax(0,1fr)] sm:grid-cols-[8.5rem_minmax(0,1fr)]">
          <div className={cn("min-w-0 px-2 py-4 transition-colors duration-300 sm:px-3 sm:py-5", identity.sidebar)}>
            <div className={cn("mx-auto mb-5 h-12 w-10 transition-colors duration-300 sm:h-14 sm:w-12", identity.emblem)} aria-hidden="true"><InstitutionalCrest variant={identity.key} /></div>
            <ul className="space-y-1" aria-label="Navegación ilustrativa del panel">
              {navigation.map(({ label, icon: Icon }, index) => (
                <li key={label} className={cn("flex min-h-9 items-center justify-center gap-2 rounded-lg px-1 text-xs font-medium sm:justify-start sm:px-2", index === 0 && "border border-current/25")}>
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sr-only sm:hidden">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 bg-secondary p-3 sm:p-4">
            <div className="rounded-xl border border-border bg-background p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-medium text-muted-foreground">Panel institucional</p><span className="text-[10px] font-medium text-muted-foreground">Datos de ejemplo</span></div>
              <p className="mt-1 text-base font-semibold leading-6 text-foreground" aria-live="polite" aria-atomic="true">{identity.name}</p>
            </div>
            <div className="mt-3 grid gap-3 min-[1200px]:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-3">
                <CalendarDays className="mb-2 size-4 text-primary" aria-hidden="true" />
                <p className="text-sm font-semibold leading-5 text-foreground">Próximos eventos</p>
                <ul className="mt-3 divide-y divide-border text-xs leading-5">
                  <li className="pb-3"><p className="font-medium text-foreground">Reunión de familias</p><p className="mt-1 text-muted-foreground">12 mar · 18:00</p></li>
                  <li className="pt-3"><p className="font-medium text-foreground">Jornada institucional</p><p className="mt-1 text-muted-foreground">18 mar · 09:00</p></li>
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <Mail className="mb-2 size-4 text-primary" aria-hidden="true" />
                <p className="text-sm font-semibold leading-5 text-foreground">Últimos mensajes</p>
                <ul className="mt-3 divide-y divide-border text-xs leading-5">
                  <li className="pb-3"><p className="font-medium text-foreground">Bienvenida al ciclo lectivo</p><p className="mt-1 text-muted-foreground">Dirección · Información para el inicio de clases.</p></li>
                  <li className="pt-3"><p className="font-medium text-foreground">Encuentro con familias</p><p className="mt-1 text-muted-foreground">Secretaría · Compartimos la agenda de la reunión.</p></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-xs leading-5 text-muted-foreground">Representación ilustrativa de personalización. Las instituciones, los eventos y los mensajes son ficticios.</figcaption>
    </figure>
  )
}
