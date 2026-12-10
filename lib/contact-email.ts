import { internalDetails, type ContactData } from "./contact"

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")
const replyTo = "contacto@alumnix.com.ar"
function emailLayout(content: string) {
  return `<!doctype html><html lang="es-AR"><head><meta name="viewport" content="width=device-width, initial-scale=1"><meta charset="utf-8"></head><body style="margin:0;background:#FFFFFF;color:#090B1B;font-family:Inter,Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:24px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:auto;border-top:4px solid #1551E5"><tr><td style="padding:28px 8px"><img src="cid:alumnix-logo" alt="Alumnix" width="200" style="display:block;width:200px;max-width:100%;height:auto;margin-bottom:28px">${content}</td></tr></table></td></tr></table></body></html>`
}
export function confirmationEmail(data: ContactData) {
  const text = `Hola, ${data.name}:\n\nGracias por tu interés en Alumnix.\n\nRecibimos tu solicitud de demostración y nuestro equipo se pondrá en contacto con vos para conocer las necesidades de tu institución y mostrarte cómo nuestra plataforma puede ayudarte a simplificar la gestión escolar.\n\nQueremos que la tecnología sea una herramienta que facilite el trabajo de toda tu comunidad educativa.\n\nGracias por confiar en nosotros.\n\nEquipo Alumnix\nTu colegio digital.`
  return { subject: "Recibimos tu solicitud de demo | Alumnix", text, html: emailLayout(text.split("\n\n").map((p) => `<p style="font-size:16px;line-height:1.7;margin:0 0 20px">${escape(p).replace(/\n/g, "<br>")}</p>`).join("")) }
}
export function internalEmail(data: ContactData, receivedAt: string) {
  const text = [`Nombre del contacto: ${data.name}`, `Institución: ${data.school}`, `Correo electrónico: ${data.email}`, `Cantidad aproximada de alumnos: ${data.students || "No informada"}`, internalDetails(data, receivedAt)].join("\n\n")
  return { subject: `Nueva solicitud de demo | ${data.school}`, text, html: emailLayout(`<h1 style="font-size:24px;color:#1551E5">Nueva solicitud de demo</h1><p style="font-size:16px;line-height:1.7">${escape(text).replace(/\n/g, "<br>")}</p>`) }
}

export async function sendContactEmail(to: string, email: ReturnType<typeof confirmationEmail>, idempotencyKey: string, logo: string, responseAddress = replyTo) {
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) return false
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
      body: JSON.stringify({ from, to: [to], reply_to: responseAddress, ...email, attachments: [{ filename: "alumnix-logo.png", content: logo, content_id: "alumnix-logo" }] }),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return false
    const body = await response.json().catch(() => ({}))
    return typeof body.id === "string" && body.id.length > 0
  } catch { return false }
}
