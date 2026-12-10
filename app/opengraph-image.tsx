import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ogAlt } from "@/lib/site"

export const runtime = "nodejs"
export const dynamic = "force-static"
export const alt = ogAlt
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OgImage() {
  const [font, logo, mark] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/Inter-SemiBold.ttf")),
    readFile(join(process.cwd(), "imagenes/08_Logotipo_Invertido_Color.svg")),
    readFile(join(process.cwd(), "imagenes/06_Isotipo_Blanco.svg")),
  ])
  return new ImageResponse(
    <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#090B1B", color: "#FFFFFF", fontFamily: "Inter", padding: "64px 72px", flexDirection: "column" }}>
      <img src={`data:image/svg+xml;base64,${mark.toString("base64")}`} alt="" width={540} height={710} style={{ position: "absolute", right: -110, top: -32, opacity: 0.07, objectFit: "contain" }} />
      <img src={`data:image/svg+xml;base64,${logo.toString("base64")}`} alt="Alumnix — Tu colegio digital" width={285} height={61} style={{ objectFit: "contain" }} />
      <div style={{ display: "flex", flexDirection: "column", marginTop: 64, position: "relative" }}>
        <div style={{ display: "flex", fontSize: 17, letterSpacing: "0.2em", color: "#98C31E" }}>SOFTWARE DE GESTIÓN EDUCATIVA</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 62, fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.04em" }}>
          <span>Toda tu institución.</span>
          <span style={{ marginTop: 8 }}>Conectada en un</span>
          <span>solo lugar.</span>
        </div>
      </div>
      <div style={{ display: "flex", position: "absolute", left: 72, bottom: 54, flexDirection: "column" }}>
        <div style={{ width: 72, height: 5, borderRadius: 4, background: "#98C31E", marginBottom: 18 }} />
        <span style={{ fontSize: 22, color: "#DDF0F2" }}>www.alumnix.com.ar</span>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Inter", data: font, style: "normal", weight: 600 }] },
  )
}
