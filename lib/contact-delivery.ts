import { confirmationEmail, internalEmail, sendContactEmail } from "./contact-email"
import { legacyPayload, type ContactData } from "./contact"
import { emailLogo } from "./assets/email-logo"

export async function deliverContact(data: ContactData, key: string, receivedAt: string) {
  const direct = process.env.CONTACT_DELIVERY === "resend"
  const confirmation = process.env.CONTACT_CONFIRMATION_ENABLED === "true"
  // Fallar antes de aceptar un lead si falta la configuración de un flujo habilitado.
  if ((direct || confirmation) && (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL)) return false
  let accepted = false
  if (direct) {
    // Alternativa explícita: reemplaza el envío de Django; nunca se ejecutan ambos.
    accepted = await sendContactEmail("contacto@alumnix.com.ar", internalEmail(data, receivedAt), `${key}-internal`, emailLogo, data.email)
  } else {
    const url = (process.env.DJANGO_URL ?? process.env.NEXT_PUBLIC_DJANGO_URL ?? "").replace(/\/$/, "")
    if (!url) return false
    const response = await fetch(`${url}/api/contacto/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(legacyPayload(data, receivedAt)), signal: AbortSignal.timeout(12000) })
    const body = await response.json().catch(() => ({}))
    accepted = response.ok && body.ok === true
  }
  if (!accepted) return false
  if (confirmation) {
    const confirmed = await sendContactEmail(data.email, confirmationEmail(data), `${key}-confirmation`, emailLogo)
    // La notificación comercial ya fue aceptada. No provocar un reenvío del lead.
    if (!confirmed) console.warn("contact_confirmation_failed")
  }
  return true
}
