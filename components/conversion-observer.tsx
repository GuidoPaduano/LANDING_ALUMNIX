"use client"

import { useEffect } from "react"
import { recordConversionEvent } from "@/lib/conversion-events"
import { sanitizeCampaign, type Campaign } from "@/lib/contact"

let campaign: Campaign = {}
export function currentCampaign() { return { ...campaign } }

/** Delegación: registra acciones reales sin modificar secciones aprobadas. */
export function ConversionObserver() {
  useEffect(() => {
    campaign = sanitizeCampaign(new URLSearchParams(window.location.search))
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a[href="#contacto"], a[href="#funcionalidades"]')
      if (link) {
        const demo = link.getAttribute("href") === "#contacto"
        const location = link.closest("header") ? "header" : link.closest("footer") ? "footer" : link.closest("section")?.id || "landing"
        recordConversionEvent(demo ? "demo_cta_click" : "product_cta_click", { location, element: demo ? "demo" : "product", interaction: "click" })
      }
    }
    document.addEventListener("click", onClick)
    // Observa aperturas y cambios de estado; no lee contenido ni datos del usuario.
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        const target = mutation.target as HTMLElement
        if (mutation.attributeName === "data-state" && target.matches('#faq button[data-state="open"]')) {
          const index = Array.from(document.querySelectorAll("#faq button[data-state]")).indexOf(target)
          recordConversionEvent("faq_expand", { location: "faq", element: `faq-${index}`, interaction: "open" })
        }
      }
    })
    const faq = document.querySelector("#faq")
    if (faq) observer.observe(faq, { attributes: true, attributeFilter: ["data-state"], subtree: true })
    return () => { document.removeEventListener("click", onClick); observer.disconnect() }
  }, [])
  return null
}
