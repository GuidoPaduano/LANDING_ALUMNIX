"use client"

import { useId, useState } from "react"
import { BookOpen, CalendarDays, FileText, LayoutDashboard, Mail, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const identities = [
  { key: "horizonte", short: "Horizonte", name: "Instituto Horizonte", mark: "H", logo: "rounded-full border-2", sidebar: "bg-brand-electric text-brand-white", accent: "bg-brand-electric", emblem: "border-brand-white/60 bg-brand-white/10 text-brand-white" },
  { key: "sur", short: "Del Sur", name: "Colegio del Sur", mark: "S", logo: "rounded-lg border-2", sidebar: "bg-brand-ink text-brand-white", accent: "bg-brand-green", emblem: "border-brand-green bg-brand-green text-brand-ink" },
  { key: "rio", short: "Río Claro", name: "Escuela Río Claro", mark: "R", logo: "rounded-t-2xl rounded-b-lg border-2", sidebar: "bg-brand-pale text-brand-ink", accent: "bg-brand-blue", emblem: "border-brand-blue bg-brand-blue text-brand-ink" },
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
            <Button key={item.key} type="button" variant={selected === index ? "default" : "outline"} className="px-4" aria-pressed={selected === index} aria-controls={previewId} aria-label={`Mostrar identidad ficticia: ${item.name}`} onClick={() => setSelected(index)}>
              {item.short}
            </Button>
          ))}
        </div>
      </fieldset>

      <div id={previewId} data-identity={identity.key} className="mt-5 overflow-hidden rounded-2xl border border-border bg-background shadow-brand">
        <div className={cn("h-1.5 transition-colors duration-300", identity.accent)} aria-hidden="true" />
        <div className="grid min-h-[330px] grid-cols-[3.5rem_minmax(0,1fr)] sm:grid-cols-[8.5rem_minmax(0,1fr)]">
          <div className={cn("min-w-0 px-2 py-4 transition-colors duration-300 sm:px-3 sm:py-5", identity.sidebar)}>
            <div className={cn("mx-auto mb-5 grid size-9 place-items-center text-lg font-semibold transition-colors duration-300 sm:size-11", identity.logo, identity.emblem)} aria-hidden="true">{identity.mark}</div>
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
              <p className="text-xs font-medium text-muted-foreground">Panel institucional</p>
              <p className="mt-1 text-base font-semibold leading-6 text-foreground" aria-live="polite" aria-atomic="true">{identity.name}</p>
            </div>
            <div className="mt-3 grid gap-3 min-[1200px]:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-3">
                <CalendarDays className="mb-2 size-4 text-primary" aria-hidden="true" />
                <p className="text-sm font-semibold leading-5 text-foreground">Próximos eventos</p>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">No hay eventos próximos.</p>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <Mail className="mb-2 size-4 text-primary" aria-hidden="true" />
                <p className="text-sm font-semibold leading-5 text-foreground">Últimos mensajes</p>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">No tenés mensajes recientes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-xs leading-5 text-muted-foreground">Representación ilustrativa de personalización. Las tres instituciones son ficticias.</figcaption>
    </figure>
  )
}
