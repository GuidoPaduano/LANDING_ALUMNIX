export const conversionEvents = ["demo_cta_click", "product_cta_click", "product_screenshot_expand", "institution_theme_change", "faq_expand", "form_start", "form_submit", "form_success", "form_error"] as const
export type ConversionEvent = (typeof conversionEvents)[number]
const locations = ["header", "hero", "comunidad", "faq", "contacto", "footer", "plataforma", "diferencial", "landing"]
const interactions = ["click", "open", "change", "start", "submit", "success", "validation", "network", "server"]
// Identificadores estrictos, nunca valores de campos, URL, texto libre ni UTM.
const identifiers = /^(demo|product|contact-form|theme-[0-2]|faq-[0-9]+|screenshot-[0-9]+)$/
export type EventDetails = { location?: string; element?: string; interaction?: string }
export function safeEventDetails(details: EventDetails = {}) {
  return {
    ...(locations.includes(details.location) ? { location: details.location } : {}),
    ...(identifiers.test(details.element || "") ? { element: details.element } : {}),
    ...(interactions.includes(details.interaction) ? { interaction: details.interaction } : {}),
  }
}
export function recordConversionEvent(name: ConversionEvent, details: EventDetails = {}) {
  if (typeof window === "undefined" || !conversionEvents.includes(name)) return
  // Bus local sin proveedor externo. Conectar adaptadores solo después de resolver consentimiento.
  window.dispatchEvent(new CustomEvent("alumnix:conversion", { detail: { name, ...safeEventDetails(details) } }))
}
