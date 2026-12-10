import Image from "next/image"
import { ShieldCheck } from "lucide-react"

import { BrandMark } from "@/components/brand-mark"
import invertedLogo from "@/imagenes/08_Logotipo_Invertido_Color.svg"

/** Esquema conceptual de roles existentes; no representa una pantalla del producto. */
export function SecurityIllustration() {
  const roles = ["Directivos", "Docentes", "Preceptores", "Familias", "Alumnos"]

  return (
    <figure className="mx-auto w-full min-w-0 max-w-md">
      <div className="relative isolate overflow-hidden rounded-3xl border border-brand-ink/10 bg-brand-ink p-6 sm:p-8">
        <BrandMark variant="white" className="absolute -right-16 -top-12 w-80 opacity-[0.07]" />
        <div className="relative">
          <div className="flex items-center justify-between gap-4">
            <Image src={invertedLogo} alt="Alumnix" className="h-auto w-40 min-w-0 sm:w-44" />
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand-white/15 bg-brand-white/[0.06] text-brand-pale" aria-hidden="true">
              <ShieldCheck className="size-6" />
            </span>
          </div>

          <div className="mt-9 rounded-2xl border border-brand-white/15 bg-brand-white/[0.06] px-4 py-6 text-center sm:px-6">
            <p className="text-xl font-semibold leading-7 text-brand-white">Accesos por rol</p>
            <p className="mx-auto mt-2 max-w-64 text-sm leading-6 text-brand-pale">La información que cada persona necesita.</p>
          </div>

          <div className="mx-auto h-6 w-px bg-brand-pale/30" aria-hidden="true" />

          <ul className="grid grid-cols-2 gap-3" aria-label="Roles de la comunidad educativa">
            {roles.map((role, index) => (
              <li
                key={role}
                className={`flex min-h-11 min-w-0 items-center justify-center rounded-xl border border-brand-white/15 bg-brand-ink px-2 py-2 text-center text-sm font-medium leading-5 text-brand-white ${index === roles.length - 1 ? "col-span-2 mx-auto w-[calc(50%-0.375rem)]" : ""}`}
              >
                {role}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs leading-5 text-muted-foreground">Esquema conceptual de accesos por rol.</figcaption>
    </figure>
  )
}
