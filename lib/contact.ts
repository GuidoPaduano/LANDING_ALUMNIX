import { z } from "zod"

export const roles = ["Directivo", "Representante legal", "Propietario", "Coordinador", "Administrativo", "Docente", "Otro"] as const
export const studentRanges = ["Hasta 100 alumnos", "Entre 101 y 300 alumnos", "Entre 301 y 500 alumnos", "Entre 501 y 1.000 alumnos", "Más de 1.000 alumnos"] as const
export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const
export type Campaign = Partial<Record<(typeof utmKeys)[number], string>>
const singleLine = (max: number) => z.string().trim().max(max, `Usá hasta ${max} caracteres.`).regex(/^[^\r\n\x00-\x1f\x7f<>]*$/, "Revisá este campo; no admite saltos de línea ni etiquetas.")
const optionalChoice = (choices: readonly string[]) => z.string().refine((s) => s === "" || choices.includes(s), "Seleccioná una opción válida.").default("")

export const contactSchema = z.object({
  name: singleLine(120).min(2, "Ingresá tu nombre completo."),
  school: singleLine(160).min(2, "Ingresá el nombre de tu institución."),
  email: singleLine(254).email("Ingresá un correo electrónico válido."),
  role: optionalChoice(roles),
  students: z.union([optionalChoice(studentRanges), z.string().regex(/^\d{1,6}$/, "Seleccioná un rango válido.")]).default(""),
  phone: singleLine(40).refine((s) => !s || (/^[+()\d .-]+$/.test(s) && s.replace(/\D/g, "").length >= 6), "Ingresá un teléfono válido, con código de área.").default(""),
  message: z.string().trim().max(3000, "Usá hasta 3.000 caracteres.").refine((s) => !/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(s), "Revisá los caracteres del mensaje.").default(""),
  website: z.string().max(200).default(""),
  campaign: z.object(Object.fromEntries(utmKeys.map((key) => [key, singleLine(120).optional()]))).strict().optional(),
})
export type ContactData = z.infer<typeof contactSchema>
export const emptyContact = { name: "", school: "", email: "", role: "", students: "", phone: "", message: "", website: "" }

export function fieldErrors(error: z.ZodError): Record<string, string> {
  return Object.fromEntries(Object.entries(error.flatten().fieldErrors).map(([key, messages]) => [key, messages?.[0] || "Revisá este campo."]))
}

export function sanitizeCampaign(params: URLSearchParams): Campaign {
  return Object.fromEntries(utmKeys.flatMap((key) => {
    const value = params.get(key)?.trim()
    return value ? [[key, value.replace(/[\x00-\x1f\x7f<>]/g, "").slice(0, 120)]] : []
  }))
}

export function internalDetails(data: ContactData, receivedAt: string) {
  return [
    data.message && `Necesidades de la institución:\n${data.message}`,
    data.role && `Cargo: ${data.role}`,
    data.phone && `Teléfono / WhatsApp: ${data.phone}`,
    `Fecha de recepción: ${receivedAt}`,
    "Origen: landing Alumnix / formulario de demo",
    ...utmKeys.flatMap((key) => data.campaign?.[key] ? [`${key}: ${data.campaign[key]}`] : []),
  ].filter(Boolean).join("\n\n")
}

/** El endpoint Django auditado acepta estos cinco campos; students es texto. */
export function legacyPayload(data: ContactData, receivedAt: string) {
  // Django genera HTML sin escaping: escapamos una vez en este límite de integración.
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")
  return { name: escape(data.name), school: escape(data.school), email: data.email, students: data.students, message: escape(internalDetails(data, receivedAt)) }
}
