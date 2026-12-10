import Image from "next/image"
import {
  Activity, ArrowRight, BarChart3, BookOpen, CalendarDays, Check,
  ClipboardCheck, FileText, GraduationCap,
  LayoutDashboard, LockKeyhole, MessageSquareText,
  ShieldCheck, UserCheck, Users,
} from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import iconColor from "@/imagenes/04_Isotipo_Color.svg"
import { BrandMark } from "@/components/brand-mark"
import { ProductShowcase } from "@/components/product-showcase"
import { productSlides } from "@/lib/product-slides"
import Header from "./_header"
import ContactSection from "./_contact-section"

const navLinks = [
  { label: "Plataforma", href: "#plataforma" },
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Seguridad", href: "#seguridad" },
  { label: "FAQ", href: "#faq" },
  { label: "Hablemos", href: "#contacto" },
]

function HeroSection() {
  return (
    <section id="plataforma" className="relative overflow-hidden bg-secondary py-16 sm:py-20 lg:py-24">
      <BrandMark className="absolute -right-32 -top-20 w-[32rem] opacity-[0.06] lg:w-[42rem]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10 xl:gap-16">
        <div className="min-w-0">
          <p className="eyebrow">Software de gestión educativa</p>
          <h1 className="mt-4 max-w-2xl text-balance font-title text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-foreground sm:text-5xl xl:text-[4rem]">
            <span className="block">Toda tu institución.</span>{" "}
            <span className="block text-primary">Conectada en un solo lugar.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-muted-foreground">Simplificá la gestión escolar, centralizá la información y conectá a directivos, docentes y familias desde una única plataforma.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild className="h-13 px-6 text-base"><a href="#contacto">Solicitá una demo <ArrowRight aria-hidden="true" /></a></Button>
            <Button asChild variant="outline" className="h-13 px-6 text-base"><a href="#funcionalidades">Ver cómo funciona</a></Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted-foreground">{["Implementación acompañada", "Acceso multidispositivo", "Soporte cercano"].map((item) => <span key={item} className="flex items-center gap-2"><Check className="size-4 text-primary" />{item}</span>)}</div>
        </div>
        <ProductShowcase slides={productSlides} />
      </div>
    </section>
  )
}

const features = [
  { icon: ClipboardCheck, title: "Asistencia simple", text: "Tomá asistencia por curso y consultá historiales individuales en segundos.", color: "bg-accent text-primary" },
  { icon: GraduationCap, title: "Notas y boletines", text: "Registrá calificaciones y compartí el progreso sin procesos manuales.", color: "bg-accent text-primary" },
  { icon: MessageSquareText, title: "Comunicación centralizada", text: "Conectá a directivos, docentes y familias desde un canal institucional.", color: "bg-accent text-primary" },
  { icon: CalendarDays, title: "Agenda escolar", text: "Organizá exámenes, entregas, actos y recordatorios por curso.", color: "bg-accent text-primary" },
  { icon: FileText, title: "Seguimiento integral", text: "Reuní observaciones, sanciones y documentación en un único perfil.", color: "bg-accent text-primary" },
  { icon: BarChart3, title: "Información para decidir", text: "Visualizá indicadores clave y detectá situaciones que requieren seguimiento.", color: "bg-accent text-primary" },
]

function FeaturesSection() {
  return (
    <section id="funcionalidades" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Todo lo importante</p>
            <h2 className="section-title mt-4 lg:text-4xl xl:text-5xl">
              <span className="block">Menos tareas repetitivas.</span>{" "}
              <span className="block text-primary">Más tiempo para educar.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground lg:justify-self-end">Alumnix ordena la información cotidiana de tu institución y la convierte en una experiencia clara para toda la comunidad.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <article key={feature.title} className="bg-background p-7 transition duration-300 hover:bg-secondary sm:p-8"><span className={`grid size-12 place-items-center rounded-2xl ${feature.color}`}><feature.icon className="size-5" /></span><h3 className="mt-8 text-xl font-bold text-foreground">{feature.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{feature.text}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function CommunitySection() {
  const roles = [
    { icon: LayoutDashboard, role: "Directivos", text: "Una visión completa para gestionar y tomar decisiones." },
    { icon: BookOpen, role: "Docentes", text: "Herramientas ágiles para el trabajo de todos los días." },
    { icon: UserCheck, role: "Preceptores", text: "Seguimiento claro de asistencia y convivencia." },
    { icon: Users, role: "Familias", text: "Información disponible y comunicación más cercana." },
    { icon: GraduationCap, role: "Alumnos", text: "Acceso a sus notas, asistencia y comunicados en un solo lugar." },
  ]
  return (
    <section id="comunidad" className="overflow-hidden bg-brand-ink py-20 text-primary-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div><p className="eyebrow !text-brand-pale">Una comunidad conectada</p><h2 className="section-title mt-4 !text-primary-foreground">Cada usuario ve exactamente lo que necesita.</h2><p className="mt-6 max-w-xl text-lg leading-8 text-brand-pale">Los permisos por rol hacen que la experiencia sea simple, segura y relevante para cada integrante de la institución.</p><Button asChild variant="outline" className="mt-8 h-12 rounded-full border-brand-white/20 bg-background/5 px-6 text-primary-foreground hover:bg-brand-white hover:text-brand-ink"><a href="#contacto">Ver Alumnix en acción <ArrowRight /></a></Button></div>
        <div className="space-y-4"><div className="grid gap-4 sm:grid-cols-3">{roles.slice(0, 3).map((item) => <article key={item.role} className="rounded-2xl border border-brand-white/10 bg-background/[0.06] p-6 backdrop-blur transition hover:bg-background/[0.1]"><span className="grid size-11 place-items-center rounded-2xl bg-brand-blue/15 text-brand-pale"><item.icon className="size-5" /></span><h3 className="mt-6 text-lg font-bold">{item.role}</h3><p className="mt-2 leading-6 text-brand-pale">{item.text}</p></article>)}</div><div className="grid gap-4 sm:grid-cols-2 sm:w-2/3 sm:mx-auto">{roles.slice(3).map((item) => <article key={item.role} className="rounded-2xl border border-brand-white/10 bg-background/[0.06] p-6 backdrop-blur transition hover:bg-background/[0.1]"><span className="grid size-11 place-items-center rounded-2xl bg-brand-blue/15 text-brand-pale"><item.icon className="size-5" /></span><h3 className="mt-6 text-lg font-bold">{item.role}</h3><p className="mt-2 leading-6 text-brand-pale">{item.text}</p></article>)}</div></div>
      </div></div>
    </section>
  )
}

function SecuritySection() {
  const checks = ["Accesos diferenciados por rol", "Conexiones protegidas", "Registro de actividad", "Respaldo periódico de datos"]
  return (
    <section id="seguridad" className="bg-secondary py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
      <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center"><div className="absolute inset-0 rounded-full border border-brand-blue/25" /><div className="absolute inset-[12%] rounded-full border border-dashed border-brand-blue/35" /><div className="absolute inset-[24%] rounded-full bg-accent" /><div className="relative grid size-28 place-items-center rounded-3xl bg-primary text-primary-foreground shadow-brand"><ShieldCheck className="size-12" /></div><span className="absolute left-[4%] top-[24%] grid size-12 place-items-center rounded-2xl bg-background text-primary shadow-brand"><LockKeyhole className="size-5" /></span><span className="absolute bottom-[15%] right-[3%] grid size-12 place-items-center rounded-2xl bg-background text-primary shadow-brand"><Activity className="size-5" /></span></div>
      <div><p className="eyebrow">Seguridad desde el diseño</p><h2 className="section-title mt-4">La información de tu escuela, cuidada todos los días.</h2><p className="mt-6 text-lg leading-8 text-muted-foreground">El acceso a datos sensibles requiere control y trazabilidad. Alumnix organiza los permisos y protege cada interacción dentro de la plataforma.</p><div className="mt-8 grid gap-3 sm:grid-cols-2">{checks.map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent"><Check className="size-4 text-primary" /></span><span className="text-sm font-bold text-foreground">{item}</span></div>)}</div></div>
    </div></section>
  )
}

function StepsSection() {
  const steps = [["01", "Conocemos tu institución", "Relevamos cómo trabaja tu equipo y qué necesita ordenar."], ["02", "Configuramos Alumnix", "Preparamos cursos, usuarios y permisos para empezar con una base clara."], ["03", "Acompañamos el inicio", "Capacitamos al equipo y damos soporte durante la implementación."]]
  return (
    <section className="bg-background py-20 sm:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Implementación acompañada</p><h2 className="section-title mt-4">Empezar es más simple de lo que parece.</h2></div><div className="relative mt-14 grid gap-5 lg:grid-cols-3"><div className="absolute left-[16%] right-[16%] top-10 hidden border-t border-dashed border-brand-blue/35 lg:block" />{steps.map(([number, title, text]) => <article key={number} className="relative rounded-2xl border border-border bg-background p-7 shadow-brand"><span className="grid size-14 place-items-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground">{number}</span><h3 className="mt-7 text-xl font-bold text-foreground">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section>
  )
}

function FAQSection() {
  const faqs = [["¿Alumnix funciona en celulares?", "Sí. La plataforma se adapta a celulares, tablets y computadoras para que cada usuario pueda acceder desde el dispositivo que utiliza habitualmente."], ["¿Qué necesita la escuela para usarlo?", "Solo una conexión a internet y un navegador actualizado. El equipo de Alumnix acompaña la configuración inicial y la puesta en marcha."], ["¿Cada persona tiene su propio acceso?", "Sí. Directivos, docentes, preceptores, familias y alumnos ingresan con usuarios individuales y permisos acordes a su rol."]]
  return (
    <section id="faq" className="scroll-mt-18 bg-secondary py-20 sm:py-28"><div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"><div><p className="eyebrow">Preguntas frecuentes</p><h2 className="section-title mt-4">Lo que necesitás saber.</h2><p className="mt-5 leading-7 text-muted-foreground">Si tenés otra consulta, escribinos y te ayudamos.</p></div><Accordion type="single" collapsible className="space-y-3">{faqs.map(([question, answer], index) => <AccordionItem key={question} value={`item-${index}`} className="rounded-2xl border border-border bg-background px-5"><AccordionTrigger className="py-5 text-left font-bold text-foreground hover:no-underline">{question}</AccordionTrigger><AccordionContent className="pb-5 leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>
  )
}

function Footer() {
  return <footer className="border-t border-border bg-background"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between"><div className="flex items-center gap-3"><Image src={iconColor} alt="Alumnix" className="size-11 object-contain" /><div><p className="font-bold text-foreground">Alumnix</p><p className="text-xs text-muted-foreground">Gestión escolar conectada</p></div></div><nav className="flex flex-wrap gap-x-6 gap-y-3">{navLinks.map((link) => <a key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary">{link.label}</a>)}</nav><p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Alumnix</p></div></footer>
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Alumnix funciona en celulares?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. La plataforma se adapta a celulares, tablets y computadoras para que cada usuario pueda acceder desde el dispositivo que utiliza habitualmente.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué necesita la escuela para usarlo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Solo una conexión a internet y un navegador actualizado. El equipo de Alumnix acompaña la configuración inicial y la puesta en marcha.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cada persona tiene su propio acceso?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Directivos, docentes, preceptores, familias y alumnos ingresan con usuarios individuales y permisos acordes a su rol.",
      },
    },
  ],
}

export default function AlumnixLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main><HeroSection /><FeaturesSection /><CommunitySection /><SecuritySection /><StepsSection /><FAQSection /><ContactSection /></main>
      <Footer />
    </div>
  )
}
