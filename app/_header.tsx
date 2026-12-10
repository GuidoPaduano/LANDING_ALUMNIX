"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import logoColor from "@/imagenes/07_Logotipo_Reducido_Sin_Eslogan.svg"

const navLinks = [
  { label: "Plataforma", href: "#plataforma" },
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Seguridad", href: "#seguridad" },
  { label: "FAQ", href: "#faq" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus() }
    }
    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [open])
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#" aria-label="Ir al inicio" className="shrink-0"><Image src={logoColor} alt="Alumnix" className="h-8 w-auto sm:h-9" loading="eager" /></a>
        <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => <a key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{link.label}</a>)}
          <Button asChild>
            <a href="#contacto">Solicitá una demo <ArrowRight aria-hidden="true" /></a>
          </Button>
        </nav>
        <button ref={menuButton} aria-controls={open ? menuId : undefined} type="button" onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full border border-border text-foreground lg:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id={menuId} aria-label="Navegación móvil" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-b border-t border-border bg-background px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold text-foreground hover:bg-secondary">{link.label}</a>)}
            <Button asChild className="mt-3 h-12 w-full">
              <a href="#contacto" onClick={() => setOpen(false)}>Solicitá una demo <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
