import Image from "next/image"
import {
  ArrowRight, BarChart3, BookOpen, CalendarDays, Check,
  ClipboardCheck, FileText, GraduationCap,
  LayoutDashboard, MessageSquareText, UserCheck, Users,
} from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import iconColor from "@/imagenes/04_Isotipo_Color.svg"
import { BrandMark } from "@/components/brand-mark"
import { ProductShowcase } from "@/components/product-showcase"
import { SecurityCore } from "@/components/security-core"
import { productSlides } from "@/lib/product-slides"
import { cn } from "@/lib/utils"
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
    { icon: LayoutDashboard, role: "Directivos", text: "Reuní la información de tu institución para gestionar y decidir." },
    { icon: BookOpen, role: "Docentes", text: "Organizá tus tareas diarias y acompañá el progreso de tus alumnos." },
    { icon: UserCheck, role: "Preceptores", text: "Consultá la asistencia y la convivencia para acompañar cada curso." },
    { icon: Users, role: "Familias", text: "Seguí la información escolar y mantené una comunicación cercana." },
    { icon: GraduationCap, role: "Alumnos", text: "Consultá tus notas, asistencias y comunicados desde un solo lugar." },
  ]
  const renderRoleCard = (item: typeof roles[number]) => (
    <article key={item.role} className={cn(
      "min-w-0 rounded-2xl border border-brand-white/10 bg-background/[0.06] p-7 transition-colors hover:bg-background/[0.1] sm:col-span-2 sm:p-8",
      item.role === "Familias" && "sm:col-start-2",
      item.role === "Alumnos" && "sm:col-start-4",
    )}>
      <span className="grid size-12 place-items-center rounded-2xl border border-brand-white/10 bg-brand-blue/15 text-brand-pale" aria-hidden="true">
        <item.icon className="size-6" />
      </span>
      <h3 className="mt-6 text-xl font-bold leading-7 text-primary-foreground">{item.role}</h3>
      <p className="mt-3 leading-7 text-brand-pale">{item.text}</p>
    </article>
  )
  return (
    <section id="comunidad" className="overflow-hidden bg-brand-ink py-20 text-primary-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 xl:grid-cols-[0.85fr_1.15fr] xl:items-center">
          <div>
            <p className="eyebrow !text-brand-pale">Una comunidad conectada</p>
            <h2 className="section-title mt-4 !text-primary-foreground">Cada usuario ve exactamente lo que necesita.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-brand-pale">Los permisos por rol hacen que la experiencia sea simple, segura y relevante para cada integrante de la institución.</p>
            <Button asChild variant="outline" className="mt-8 h-12 rounded-full border-brand-white/20 bg-background/5 px-6 text-primary-foreground hover:bg-brand-white hover:text-brand-ink"><a href="#contacto">Ver Alumnix en acción <ArrowRight /></a></Button>
          </div>
          <div className="grid auto-rows-fr gap-5 sm:grid-cols-6">{roles.map(renderRoleCard)}</div>
        </div>
      </div>
    </section>
  )
}

function SecuritySection() {
  const checks = ["Accesos diferenciados por rol", "Conexiones protegidas", "Registro de actividad", "Respaldo periódico de datos"]
  return (
    <section id="seguridad" className="bg-secondary py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
      <SecurityCore />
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

const landingFaqs = [
  ["¿Cuánto tiempo lleva implementar Alumnix?", "El tiempo de implementación depende del tamaño y las necesidades de cada institución. Nuestro equipo te acompaña durante la configuración inicial, la preparación de usuarios y cursos, y la capacitación del personal para facilitar una puesta en marcha ordenada."],
  ["¿Alumnix se adapta a la forma de trabajo de nuestra institución?", "Sí. Alumnix permite configurar cursos, usuarios, permisos e identidad visual de cada institución. Durante la implementación, conocemos tu dinámica de trabajo para ayudarte a incorporar la plataforma de manera organizada, respetando las particularidades de tu comunidad educativa."],
  ["¿Alumnix funciona en celulares?", "Sí. Alumnix cuenta con un diseño adaptable que permite acceder desde computadoras, tablets y celulares. Podés utilizar la plataforma directamente desde el navegador, sin necesidad de instalar aplicaciones adicionales."],
  ["¿Cada usuario tiene su propio acceso?", "Sí. Cada integrante de la comunidad educativa cuenta con su propio usuario y permisos diferenciados según su rol. Directivos, docentes, preceptores, familias y alumnos acceden a la información y las herramientas correspondientes a sus responsabilidades."],
  ["¿Qué soporte recibe la institución?", "Nuestro equipo acompaña a la institución durante la configuración, la capacitación y la puesta en marcha de Alumnix. Buscamos que la incorporación de la tecnología sea una experiencia clara y sencilla para toda la comunidad educativa."],
  ["¿Puedo gestionar notas, asistencias y comunicados desde un mismo lugar?", "Sí. Alumnix centraliza las calificaciones, asistencias, comunicaciones, eventos escolares y el seguimiento de los alumnos en una única plataforma. Esto facilita el acceso a la información y reduce la necesidad de utilizar herramientas separadas."],
  ["¿Cómo se protege la información de nuestra institución?", "Alumnix organiza el acceso a la información mediante usuarios individuales y permisos diferenciados según cada rol. De esta manera, cada integrante de la comunidad educativa accede únicamente a la información que le corresponde."],
  ["¿Qué necesita mi institución para utilizar Alumnix?", "Solo necesitás una conexión a internet y un dispositivo con navegador web. No es necesario instalar servidores ni adquirir equipamiento específico para comenzar a utilizar la plataforma."],
  ["¿La plataforma puede tener el logo de nuestro colegio?", "Sí. Alumnix permite incorporar el nombre y el logotipo de tu institución, manteniendo su identidad dentro de la plataforma y ofreciendo una experiencia familiar para directivos, docentes, alumnos y familias."],
  ["¿Cuánto cuesta Alumnix?", "Contactá a nuestro equipo para conocer una propuesta comercial acorde a las características y necesidades de tu institución. Podés solicitar una demostración para conocer la plataforma antes de tomar una decisión."],
  ["¿Puedo conocer la plataforma antes de contratarla?", "Por supuesto. Podés solicitar una demostración personalizada para conocer las funcionalidades de Alumnix, resolver tus dudas y descubrir cómo la plataforma puede ayudar a tu institución."],
] as const

function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-18 bg-secondary py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="section-title mt-4">Lo que necesitás saber.</h2>
          <p className="mt-5 leading-7 text-muted-foreground">Si tenés otra consulta, escribinos y te ayudamos.</p>
        </div>
        <div className="min-w-0">
          <Accordion type="single" collapsible className="space-y-3">
            {landingFaqs.map(([question, answer], index) => (
              <AccordionItem key={question} value={`item-${index}`} className="rounded-2xl border border-border bg-background px-5">
                <AccordionTrigger className="gap-3 py-5 text-left font-bold text-foreground hover:no-underline">{question}</AccordionTrigger>
                <AccordionContent className="pb-5 leading-7 text-muted-foreground">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-6 text-sm leading-6">
            <a href="#contacto" className="font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary">¿Tenés otra consulta? Hablemos</a>
          </p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="border-t border-border bg-background"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between"><div className="flex items-center gap-3"><Image src={iconColor} alt="Alumnix" className="size-11 object-contain" /><div><p className="font-bold text-foreground">Alumnix</p><p className="text-xs text-muted-foreground">Gestión escolar conectada</p></div></div><nav className="flex flex-wrap gap-x-6 gap-y-3">{navLinks.map((link) => <a key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary">{link.label}</a>)}</nav><p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Alumnix</p></div></footer>
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: landingFaqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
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
