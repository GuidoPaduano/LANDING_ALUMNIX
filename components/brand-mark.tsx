import Image from "next/image"

import colorMark from "@/imagenes/04_Isotipo_Color.svg"
import whiteMark from "@/imagenes/06_Isotipo_Blanco.svg"
import { cn } from "@/lib/utils"

type BrandMarkProps = {
  variant?: "color" | "white"
  className?: string
}

/** Recurso exclusivamente decorativo. El contenedor padre controla el recorte. */
export function BrandMark({ variant = "color", className }: BrandMarkProps) {
  return (
    <span aria-hidden="true" className={cn("pointer-events-none block select-none", className)}>
      <Image
        src={variant === "white" ? whiteMark : colorMark}
        alt=""
        draggable={false}
        className="block h-auto w-full object-contain"
      />
    </span>
  )
}
