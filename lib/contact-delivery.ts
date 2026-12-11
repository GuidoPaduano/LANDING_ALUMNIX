import { confirmationEmail, internalEmail, sendContactEmail } from "./contact-email"
import { legacyPayload, type ContactData } from "./contact"
import { emailLogo } from "./assets/email-logo"

// Solo códigos operativos: nunca registrar payload, URL, claves ni errores del proveedor.
function deliveryFailure(reason: string, status?: number) {
  console.error("contact_delivery_failed", { reason, ...(status === undefined ? {} : { status }) })
  return false
}

export async function deliverContact(data: ContactData, key: string, receivedAt: string) {
  const direct = process.env.CONTACT_DELIVERY === "resend"
  const confirmation = process.env.CONTACT_CONFIRMATION_ENABLED === "true"
  // Fallar antes de aceptar un lead si falta la configuración de un flujo habilitado.
  if ((direct || confirmation) && (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL)) return deliveryFailure("resend_configuration_missing")
  let accepted = false
  if (direct) {
    // Alternativa explícita: reemplaza el envío de Django; nunca se ejecutan ambos.
    accepted = await sendContactEmail("contacto@alumnix.com.ar", internalEmail(data, receivedAt), `${key}-internal`, emailLogo, data.email)
  } else {
    const url = (process.env.DJANGO_URL ?? process.env.NEXT_PUBLIC_DJANGO_URL ?? "").replace(/\/$/, "")
    if (!url) return deliveryFailure("django_url_missing")
    try {
      new URL(`${url}/api/contacto/`)
    } catch { return deliveryFailure("django_url_invalid") }
    try {
      const response = await fetch(`${url}/api/contacto/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(legacyPayload(data, receivedAt)), signal: AbortSignal.timeout(12000) })
      if (!response.ok) return deliveryFailure("django_http_error", response.status)
      const body = await response.json().catch(() => null)
      if (body?.ok !== true) return deliveryFailure("django_acknowledgement_missing", response.status)
      accepted = true
    } catch (error) {
      const timedOut = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name)
      return deliveryFailure(timedOut ? "django_timeout" : "django_connection_failed")
    }
  }
  if (!accepted) return deliveryFailure("resend_delivery_failed")
  if (confirmation) {
    const confirmed = await sendContactEmail(data.email, confirmationEmail(data), `${key}-confirmation`, emailLogo)
    // La notificación comercial ya fue aceptada. No provocar un reenvío del lead.
    if (!confirmed) console.warn("contact_confirmation_failed")
  }
  return true
}
