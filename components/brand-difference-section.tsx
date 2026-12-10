import { PersonalizationPreview } from "@/components/personalization-preview"

const differences = [
  { title: "Simple desde el primer acceso.", text: "Una experiencia intuitiva para que cada integrante de la comunidad educativa encuentre lo que necesita." },
  { title: "Tu institución. Tu identidad.", text: "Personalizá la plataforma con el nombre, el logotipo y los colores de tu institución." },
  { title: "Menos herramientas. Más claridad.", text: "Centralizá la información y las tareas cotidianas en un mismo entorno." },
]

export function BrandDifferenceSection() {
  return (
    <section id="diferencial" aria-labelledby="diferencial-title" className="border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">El diferencial Alumnix</p>
          <h2 id="diferencial-title" className="section-title mt-4">
            <span className="block">La tecnología educativa</span>{" "}
            <span className="block text-primary">no tiene por qué ser complicada.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Diseñamos Alumnix poniendo la facilidad de uso en el centro de cada decisión. Una plataforma que se adapta a las personas, y no al revés.</p>
        </div>
        <div className="mt-12 grid min-w-0 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <ol className="divide-y divide-border border-y border-border">
            {differences.map((item, index) => (
              <li key={item.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 py-7 sm:gap-6 sm:py-8">
                <span className="pt-1 text-sm font-medium tabular-nums text-primary" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-bold leading-7 text-foreground">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <PersonalizationPreview />
        </div>
      </div>
    </section>
  )
}
