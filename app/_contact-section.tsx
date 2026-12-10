"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react"
import { BrandMark } from "@/components/brand-mark"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PrivacyNote } from "@/components/privacy-note"
import { currentCampaign } from "@/components/conversion-observer"
import { contactSchema, emptyContact, fieldErrors, roles, studentRanges } from "@/lib/contact"
import { recordConversionEvent } from "@/lib/conversion-events"

const selectClass = "h-12 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"

export default function ContactSection() {
  const [formData, setFormData] = useState(emptyContact)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const inFlight = useRef(false)
  const started = useRef(false)
  const requestId = useRef("")
  useEffect(() => { if (sent) successRef.current?.focus() }, [sent])
  const event = (name: "form_start" | "form_submit" | "form_success" | "form_error", interaction: string) => recordConversionEvent(name, { location: "contacto", element: "contact-form", interaction })
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((previous) => ({ ...previous, [e.target.name]: e.target.value }))
    setErrors((previous) => ({ ...previous, [e.target.name]: "" }))
    requestId.current = ""
    if (!started.current) { started.current = true; event("form_start", "start") }
  }
  const focusError = (fields: Record<string, string>) => {
    const first = Object.keys(fields)[0]
    const input = formRef.current?.elements.namedItem(first)
    if (input instanceof HTMLElement) input.focus()
  }
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (inFlight.current) return
    const result = contactSchema.safeParse({ ...formData, campaign: currentCampaign() })
    if (!result.success) {
      const fields = fieldErrors(result.error)
      setErrors(fields)
      focusError(fields)
      event("form_error", "validation")
      return
    }
    inFlight.current = true
    requestId.current ||= crypto.randomUUID()
    setLoading(true)
    setError("")
    setErrors({})
    event("form_submit", "submit")
    try {
      const res = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": requestId.current }, body: JSON.stringify(result.data), signal: AbortSignal.timeout(25000) })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || body.ok !== true) {
        // Los detalles internos del servicio nunca se muestran al visitante.
        const fields = res.status === 400 && body.errors && typeof body.errors === "object" ? body.errors : {}
        setErrors(fields)
        focusError(fields)
        setError("No pudimos enviar tu solicitud. Ocurrió un inconveniente al procesar tus datos. Por favor, intentá nuevamente.")
        event("form_error", "server")
        return
      }
      setSent(true)
      event("form_success", "success")
    } catch {
      setError("No pudimos enviar tu solicitud. Ocurrió un inconveniente al procesar tus datos. Por favor, intentá nuevamente.")
      event("form_error", "network")
    } finally { inFlight.current = false; setLoading(false) }
  }
  const a11y = (name: keyof typeof emptyContact) => ({ "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined })
  const errorFor = (name: keyof typeof emptyContact) => errors[name] ? <p id={`${name}-error`} className="text-sm text-destructive">{errors[name]}</p> : null

  return (
    <section id="contacto" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-primary">
          <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="relative overflow-hidden p-6 text-primary-foreground sm:p-10 lg:p-12">
              <BrandMark variant="white" className="absolute -bottom-16 -left-24 w-72 opacity-[0.06]" />
              <div className="relative">
                <p className="eyebrow !text-brand-pale">Hablemos</p>
                <h2 className="section-title mt-4 !text-primary-foreground lg:text-4xl">Descubrí cómo Alumnix puede ayudar a tu escuela.</h2>
                <p className="mt-5 leading-7 text-brand-ice">Coordiná una conversación con nuestro equipo y conocé cómo Alumnix puede adaptarse a las necesidades de tu institución.</p>
                <ul className="mt-8 space-y-4">{["Demo personalizada", "Asesoramiento sin compromiso", "Implementación acompañada"].map((item) => <li key={item} className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 className="size-5 shrink-0 text-brand-pale" aria-hidden="true" />{item}</li>)}</ul>
              </div>
            </div>
            {sent ? (
              <div className="flex min-w-0 flex-col items-center justify-center gap-5 bg-background p-6 text-center sm:p-10 lg:p-12">
                <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
                <h3 ref={successRef} tabIndex={-1} className="text-2xl font-semibold text-foreground focus:outline-none">¡Recibimos tu solicitud!</h3>
                <p className="leading-7 text-muted-foreground">Gracias por tu interés en Alumnix. Nuestro equipo se pondrá en contacto con vos para coordinar una demostración personalizada y conocer las necesidades de tu institución.</p>
                <p className="text-sm leading-6 text-muted-foreground">Estamos un paso más cerca de conectar tu comunidad educativa.</p>
                <Button asChild variant="outline"><a href="#">Volver al inicio</a></Button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={loading} aria-labelledby="contact-title" className="min-w-0 bg-background p-6 sm:p-10 lg:p-10">
                <h3 id="contact-title" className="text-2xl font-semibold text-foreground">Solicitá una demo.</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Completá tus datos y nuestro equipo se pondrá en contacto con vos.</p>
                <p className="mt-3 text-xs text-muted-foreground">Los campos con * son obligatorios.</p>
                <fieldset disabled={loading} className="mt-6 grid min-w-0 gap-x-4 gap-y-5 sm:grid-cols-2">
                  <legend className="sr-only">Datos para solicitar una demostración</legend>
                  <div className="min-w-0 space-y-2"><Label htmlFor="name">Nombre completo *</Label><Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Juan Pérez" maxLength={120} required {...a11y("name")} />{errorFor("name")}</div>
                  <div className="min-w-0 space-y-2"><Label htmlFor="school">Institución *</Label><Input id="school" name="school" autoComplete="organization" value={formData.school} onChange={handleChange} placeholder="Nombre del colegio" maxLength={160} required {...a11y("school")} />{errorFor("school")}</div>
                  <div className="min-w-0 space-y-2"><Label htmlFor="email">Correo electrónico *</Label><Input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={formData.email} onChange={handleChange} placeholder="nombre@colegio.edu.ar" maxLength={254} required {...a11y("email")} />{errorFor("email")}</div>
                  <div className="min-w-0 space-y-2"><Label htmlFor="role">Cargo (opcional)</Label><select id="role" name="role" value={formData.role} onChange={handleChange} className={selectClass} {...a11y("role")}><option value="">Seleccioná tu cargo</option>{roles.map((role) => <option key={role}>{role}</option>)}</select>{errorFor("role")}</div>
                  <div className="min-w-0 space-y-2"><Label htmlFor="students">Cantidad de alumnos (opcional)</Label><select id="students" name="students" value={formData.students} onChange={handleChange} className={selectClass} {...a11y("students")}><option value="">Seleccioná un rango</option>{studentRanges.map((range) => <option key={range}>{range}</option>)}</select>{errorFor("students")}</div>
                  <div className="min-w-0 space-y-2"><Label htmlFor="phone">Teléfono o WhatsApp (opcional)</Label><Input id="phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+54 9…" maxLength={40} {...a11y("phone")} />{errorFor("phone")}</div>
                  <div className="space-y-2 sm:col-span-2"><Label htmlFor="message">¿Qué les gustaría resolver con Alumnix? (opcional)</Label><Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Contanos brevemente sobre tu institución…" maxLength={3000} rows={3} {...a11y("message")} />{errorFor("message")}</div>
                  <div hidden aria-hidden="true"><label htmlFor="website">Sitio web</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} /></div>
                  {error && <p role="alert" className="text-sm leading-6 text-destructive sm:col-span-2">{error}</p>}
                  {Object.values(errors).some(Boolean) && <p role="alert" className="sr-only sm:col-span-2">Revisá los campos indicados para enviar tu solicitud.</p>}
                  <Button type="submit" disabled={loading} className="h-12 text-base sm:col-span-2">{loading ? <><LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" /><span>Enviando solicitud…</span></> : <><span>Solicitar mi demo</span><ArrowRight aria-hidden="true" /></>}</Button>
                </fieldset>
                <div className="mt-4"><PrivacyNote /></div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
