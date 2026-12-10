export const siteUrl = "https://www.alumnix.com.ar"
export const siteTitle = "Alumnix | Software de gestión escolar y comunicación educativa"
export const siteDescription = "Simplificá la gestión de tu institución con Alumnix. Centralizá asistencia, calificaciones, boletines y comunicación escolar en una plataforma intuitiva y personalizable. Solicitá una demo."
export const ogAlt = "Alumnix. Toda tu institución. Conectada en un solo lugar. Software de gestión educativa."

export function canIndex(env: Record<string, string | undefined> = process.env) {
  // Preview y desarrollo permanecen fuera del índice. La excepción es explícita para hosting fuera de Vercel.
  return env.VERCEL_ENV === "production" || (env.VERCEL_ENV === undefined && env.ALLOW_INDEXING === "true")
}
