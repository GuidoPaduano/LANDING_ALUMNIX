"use client"

import { useEffect, useId, useRef, useState } from "react"
import Image, { type StaticImageData } from "next/image"
import dynamic from "next/dynamic"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { recordConversionEvent } from "@/lib/conversion-events"
import type { ExpandedScreenshot } from "@/components/product-image-dialog"

const ProductImageDialog = dynamic(() => import("@/components/product-image-dialog").then((module) => module.ProductImageDialog), {
  ssr: false,
  loading: () => <p className="sr-only" role="status">Abriendo captura…</p>,
})

export type ProductScreenshot = { src: StaticImageData; alt: string }
export type ProductSlide = {
  title: string
  desktop: ProductScreenshot
  mobile?: ProductScreenshot
}

export function ProductCarousel({ slides }: { slides: ProductSlide[] }) {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, duration: 0 })
  const [activeIndex, setActiveIndex] = useState(0)
  const viewportId = useId()
  const activeSlide = slides[activeIndex] ?? slides[0]
  const [expandedScreenshot, setExpandedScreenshot] = useState<ExpandedScreenshot | null>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!carousel) return
    const updateSelection = () => setActiveIndex(carousel.selectedScrollSnap())
    carousel.on("select", updateSelection).on("reInit", updateSelection)
    return () => { carousel.off("select", updateSelection).off("reInit", updateSelection) }
  }, [carousel])

  return (
    <>
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Capturas de la plataforma Alumnix"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); carousel?.scrollPrev() }
          if (event.key === "ArrowRight") { event.preventDefault(); carousel?.scrollNext() }
          if (event.key === "Home") { event.preventDefault(); carousel?.scrollTo(0) }
          if (event.key === "End") { event.preventDefault(); carousel?.scrollTo(slides.length - 1) }
        }}
        className="min-w-0 rounded-2xl"
      >
        <div id={viewportId} ref={viewportRef} className="overflow-hidden">
          <div className="flex touch-pan-y touch-pinch-zoom">
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${index + 1} de ${slides.length}: ${slide.title}`}
                aria-hidden={index !== activeIndex}
                inert={index !== activeIndex}
                className="min-w-0 flex-[0_0_100%]"
              >
                <div className={cn("relative", slide.mobile && "pb-12 pr-9 sm:pb-16 sm:pr-12")}>
                  <div className="overflow-hidden rounded-2xl border border-brand-ink/15 bg-brand-ink p-1.5 shadow-brand sm:rounded-3xl sm:p-2">
                    <div
                      className="relative overflow-hidden rounded-xl bg-secondary"
                      style={{ aspectRatio: `${slide.desktop.src.width} / ${slide.desktop.src.height}` }}
                    >
                      <button
                        type="button"
                        className="absolute inset-0 cursor-zoom-in rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                        aria-label={`Ampliar captura: ${slide.title}`}
                        aria-haspopup="dialog"
                        onClick={(event) => {
                          recordConversionEvent("product_screenshot_expand", { location: "plataforma", element: `screenshot-${index}`, interaction: "open" })
                          openerRef.current = event.currentTarget
                          setExpandedScreenshot({ ...slide.desktop, title: slide.title })
                        }}
                      >
                        <Image
                          src={slide.desktop.src}
                          alt={slide.desktop.alt}
                          fill
                          draggable={false}
                          sizes="(min-width: 1280px) 646px, (min-width: 1024px) calc(56vw - 58px), (min-width: 768px) 672px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                          preload={index === 0}
                          fetchPriority={index === 0 ? "high" : undefined}
                          className="object-contain"
                        />
                        <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-2 text-xs font-medium text-foreground shadow-brand" aria-hidden="true">
                          <Maximize2 className="size-3.5" /> Ampliar
                        </span>
                      </button>
                    </div>
                  </div>
                  {slide.mobile && (
                    <div className="absolute bottom-0 right-0 w-[29%] overflow-hidden rounded-[1.25rem] border-4 border-brand-ink bg-brand-ink p-0.5 shadow-brand sm:rounded-[1.75rem] sm:border-[6px]">
                      <Image src={slide.mobile.src} alt={slide.mobile.alt} sizes="(min-width: 1024px) 195px, 29vw" className="block h-auto w-full rounded-2xl" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-3">
          <Button type="button" variant="outline" size="icon" aria-label="Captura anterior" aria-controls={viewportId} disabled={slides.length < 2} onClick={() => carousel?.scrollPrev()}>
            <ArrowLeft aria-hidden="true" />
          </Button>
          <div aria-live="polite" aria-atomic="true" className="flex min-h-11 min-w-0 items-center justify-center text-center">
            <p className="text-sm font-medium leading-5 text-foreground">{activeSlide.title}</p>
          </div>
          <Button type="button" variant="outline" size="icon" aria-label="Captura siguiente" aria-controls={viewportId} disabled={slides.length < 2} onClick={() => carousel?.scrollNext()}>
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        {slides.length > 1 && (
          <div role="group" aria-label="Elegir captura" className="mt-1 flex flex-wrap justify-center">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Ver captura: ${slide.title}`}
                aria-controls={viewportId}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => carousel?.scrollTo(index)}
                className="group grid size-11 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full transition-[transform,background-color] duration-200 motion-reduce:transition-none",
                    index === activeIndex ? "scale-150 bg-primary" : "bg-brand-slate group-hover:bg-primary",
                  )}
                />
              </button>
            ))}
          </div>
        )}
      </div>
      {expandedScreenshot && <ProductImageDialog screenshot={expandedScreenshot} onClose={() => setExpandedScreenshot(null)} openerRef={openerRef} />}
    </>
  )
}
