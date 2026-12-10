import { BrandMark } from "@/components/brand-mark"

export function BrandPhilosophySection() {
  return (
    <section id="filosofia" aria-labelledby="filosofia-title" className="relative isolate overflow-hidden bg-brand-ink py-16 text-brand-white sm:py-20">
      <BrandMark variant="white" className="absolute -bottom-28 -right-20 w-80 opacity-[0.06] sm:w-[28rem]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow !text-brand-green">Nuestra filosofía</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <h2 id="filosofia-title" className="section-title !text-brand-white lg:text-4xl">
            <span className="block">La simplicidad no es una funcionalidad.</span>{" "}
            <span className="mt-2 block">Es nuestro punto de partida.</span>
          </h2>
          <div className="space-y-5 border-l-2 border-brand-green/70 pl-5 leading-7 text-brand-pale sm:pl-6">
            <p>Alumnix nació de una necesidad concreta: hacer que las plataformas educativas sean más fáciles de utilizar. Creemos que la tecnología debe facilitar el trabajo de las personas, no agregar nuevas dificultades.</p>
            <p>Por eso, la usabilidad, la claridad y la simplicidad están en el centro de cada decisión que tomamos.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
