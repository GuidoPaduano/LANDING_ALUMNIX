"use client"

import { useState, type RefObject } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import Image from "next/image"
import { Minimize2, X, ZoomIn } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { ProductScreenshot } from "@/components/product-carousel"

export type ExpandedScreenshot = ProductScreenshot & { title: string }

export function ProductImageDialog({ screenshot, onClose, openerRef }: {
  screenshot: ExpandedScreenshot | null
  onClose: () => void
  openerRef: RefObject<HTMLButtonElement | null>
}) {
  return (
    <Dialog.Root open={screenshot !== null} onOpenChange={(open) => { if (!open) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-ink/80" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            openerRef.current?.focus({ preventScroll: true })
          }}
          className="fixed inset-3 z-50 mx-auto flex h-[calc(100dvh-1.5rem)] max-w-[1600px] flex-col gap-3 rounded-2xl border border-border bg-background p-3 shadow-brand sm:inset-6 sm:h-[calc(100dvh-3rem)] sm:p-4"
        >
          {screenshot && <ExpandedImage key={screenshot.src.src} screenshot={screenshot} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function ExpandedImage({ screenshot }: { screenshot: ExpandedScreenshot }) {
  const [zoomed, setZoomed] = useState(false)

  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <Dialog.Title className="min-w-0 self-center text-base font-semibold leading-6 text-foreground">{screenshot.title}</Dialog.Title>
        <Dialog.Close asChild>
          <Button type="button" variant="outline" size="icon" className="shrink-0" aria-label="Cerrar captura ampliada">
            <X aria-hidden="true" />
          </Button>
        </Dialog.Close>
      </div>
      <Dialog.Description className="sr-only">Captura ampliada de Alumnix. Podés acercar la imagen y desplazarte para ver sus detalles. Cerrá con el botón de cierre o la tecla Escape.</Dialog.Description>
      <div className="relative min-h-0 flex-1 overflow-auto overscroll-contain rounded-xl bg-secondary" tabIndex={0} role="region" aria-label="Imagen ampliada; desplazable al acercar">
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          fill={!zoomed}
          sizes={zoomed ? `${screenshot.src.width}px` : "(min-width: 1648px) 1568px, calc(100vw - 48px)"}
          loading="eager"
          draggable={false}
          className={zoomed ? "block h-auto max-w-none" : "object-contain"}
          style={zoomed ? { width: screenshot.src.width } : undefined}
        />
      </div>
      <div className="flex items-center justify-end gap-3">
        <Button type="button" variant="outline" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)}>
          {zoomed ? <Minimize2 aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
          {zoomed ? "Ajustar a la ventana" : "Acercar"}
        </Button>
      </div>
    </>
  )
}
