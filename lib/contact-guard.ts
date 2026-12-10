import { createHash } from "node:crypto"
const ttl = 24 * 60 * 60 * 1000
const requests = new Map<string, { expires: number; receivedAt: string; result?: Promise<boolean> }>()
const limits = new Map<string, { expires: number; count: number }>()
export const fingerprint = (value: string) => createHash("sha256").update(value).digest("hex")
function prune<T extends { expires: number }>(map: Map<string, T>, now: number) {
  for (const [key, entry] of map) if (entry.expires <= now) map.delete(key)
}
/** Defensa por instancia; requiere WAF/límite distribuido para garantías entre instancias. */
export function allowContact(ip: string) {
  const now = Date.now()
  prune(limits, now)
  const key = fingerprint(ip)
  const entry = limits.get(key)
  if (entry) { entry.count++; return entry.count <= 5 }
  if (limits.size >= 2000) return false
  limits.set(key, { expires: now + 60_000, count: 1 })
  return true
}
export function deliverOnce(key: string, deliver: (receivedAt: string) => Promise<boolean>) {
  const now = Date.now()
  prune(requests, now)
  const previous = requests.get(key)
  if (previous?.result) return previous.result
  if (!previous && requests.size >= 10_000) return Promise.resolve(false)
  // Promise creada antes de invocar la integración para cerrar carreras concurrentes.
  const receivedAt = previous?.receivedAt || new Date(now).toISOString()
  const result = Promise.resolve().then(() => deliver(receivedAt)).catch(() => false)
  const entry = { expires: previous?.expires || now + ttl, receivedAt, result }
  requests.set(key, entry)
  void result.then((ok) => { if (!ok) entry.result = undefined })
  return result
}
