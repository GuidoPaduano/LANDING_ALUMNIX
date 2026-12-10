import { NextRequest, NextResponse } from "next/server"
import { contactSchema, fieldErrors } from "@/lib/contact"
import { deliverContact } from "@/lib/contact-delivery"
import { allowContact, deliverOnce, fingerprint } from "@/lib/contact-guard"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"
const failure = (status: number) => NextResponse.json({ detail: "No pudimos enviar tu solicitud. Por favor, intentá nuevamente." }, { status })

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin")
  if (origin && origin !== req.nextUrl.origin) return failure(403)
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return failure(415)
  let body: unknown
  try {
    const reader = req.body?.getReader()
    if (!reader) return failure(400)
    let size = 0
    const chunks: Uint8Array[] = []
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.length
      if (size > 16_384) { await reader.cancel(); return failure(413) }
      chunks.push(value)
    }
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"))
  } catch { return failure(400) }
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ errors: fieldErrors(parsed.error) }, { status: 400 })
  if (parsed.data.website) return failure(400)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (!allowContact(ip)) return failure(429)
  const suppliedKey = req.headers.get("idempotency-key") || "legacy"
  if (suppliedKey.length > 100) return failure(400)
  const key = fingerprint(`${suppliedKey}:${JSON.stringify(parsed.data)}`)
  const ok = await deliverOnce(key, (receivedAt) => deliverContact(parsed.data, key, receivedAt))
  return ok ? NextResponse.json({ ok: true }) : failure(502)
}
