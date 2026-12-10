export function PrivacyNote({ footer = false }: { footer?: boolean }) {
  const url = process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL
  const valid = url && (/^\/(?!\/)/.test(url) || /^https:\/\//.test(url))
  if (footer) return valid ? <a href={url} className="text-sm text-muted-foreground underline underline-offset-4">Política de privacidad</a> : null
  return <p className="text-xs leading-5 text-muted-foreground">Usaremos los datos que compartas para responder tu consulta y coordinar la demostración. {valid && <a href={url} className="font-medium underline underline-offset-4">Política de privacidad</a>}</p>
}
