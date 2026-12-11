/* eslint-disable @typescript-eslint/no-require-imports -- Runner CommonJS de Node y hook de TypeScript exclusivo de pruebas. */
const assert = require('node:assert/strict')
const { test, beforeEach, afterEach } = require('node:test')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const Module = require('node:module')
// Usa el compilador ya instalado: no agrega un runner ni cambia el build de producción.
const resolve = Module._resolveFilename
Module._resolveFilename = function(id, ...rest) { return resolve.call(this, id.startsWith('@/') ? path.join(__dirname, '..', id.slice(2)) : id, ...rest) }
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, file)
const { NextRequest } = require('next/server')
const { POST } = require('../app/api/contacto/route.ts')
const { contactSchema, sanitizeCampaign, legacyPayload } = require('../lib/contact.ts')
const { confirmationEmail, internalEmail } = require('../lib/contact-email.ts')
const { recordConversionEvent, conversionEvents } = require('../lib/conversion-events.ts')
const { deliverOnce, allowContact } = require('../lib/contact-guard.ts')
const payload = { name: 'Ana Ejemplo', school: 'Escuela de prueba', email: 'demo@example.test', role: 'Directivo', students: 'Entre 101 y 300 alumnos', phone: '+54 9 11 5555 0000', message: 'Consulta ficticia', campaign: { utm_source: 'campana-prueba' } }
const savedEnv = { ...process.env }
const originalFetch = global.fetch
let serial = 0
function request(data = payload, extra = {}) { return new NextRequest('http://localhost:3000/api/contacto', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': `test-${++serial}`, 'idempotency-key': `test-${serial}`, ...extra }, body: JSON.stringify(data) }) }
beforeEach(() => { process.env.DJANGO_URL = 'https://django.example.test'; delete process.env.CONTACT_DELIVERY; delete process.env.CONTACT_CONFIRMATION_ENABLED; delete process.env.RESEND_API_KEY; delete process.env.RESEND_FROM_EMAIL; global.fetch = async () => { throw Error('Prueba intentó acceder a una red no simulada') } })
afterEach(() => { process.env = { ...savedEnv }; global.fetch = originalFetch; delete global.window })

test('acepta Gmail y campos opcionales vacíos; rechaza obligatorios, correo, teléfonos, opciones y longitudes inválidos', () => {
  assert.equal(contactSchema.safeParse({ name: 'Ana', school: 'Colegio', email: 'ejemplo@gmail.com' }).success, true)
  for (const bad of [{name:''}, {school:''}, {email:'incorrecto'}, {role:'Inventado'}, {students:'Un millón'}, {phone:'abc'}, {message:'x'.repeat(3001)}, {name:'Ana\nBcc: ejemplo'}, {campaign:{utm_source:'x'.repeat(121)}}]) assert.equal(contactSchema.safeParse({...payload,...bad}).success, false)
  assert.equal(contactSchema.safeParse({...payload, students:'500'}).success, true)
})
test('captura solo UTM admitidas, limita longitud y elimina controles sin almacenar cookies', () => {
  const campaign = sanitizeCampaign(new URLSearchParams({ utm_source:'x'.repeat(150), utm_medium:' email\n<> ', email:'no-se-conserva', utm_term:'escuelas' }))
  assert.equal(campaign.utm_source.length,120); assert.equal(campaign.utm_medium,'email'); assert.equal(campaign.utm_term,'escuelas'); assert.equal(campaign.email,undefined)
})
test('mantiene contrato Django y suma cargo, teléfono, fecha y campaña solo al mensaje interno', () => {
  const data = contactSchema.parse({...payload, message:'<img src=x onerror=alert(1)> & consulta'})
  const forwarded = legacyPayload(data, '2026-12-10T20:00:00Z')
  assert.deepEqual(Object.keys(forwarded),['name','school','email','students','message'])
  assert.match(forwarded.message,/Cargo: Directivo/); assert.match(forwarded.message,/utm_source: campana-prueba/); assert.match(forwarded.message,/2026-12-10/); assert.doesNotMatch(forwarded.message,/<img/)
})
test('envío Django exitoso devuelve éxito solo con confirmación explícita del upstream', async () => {
  let count = 0
  global.fetch = async (url, init) => { assert.equal(url,'https://django.example.test/api/contacto/'); count++; assert.equal(JSON.parse(init.body).students,payload.students); return Response.json({ok:true}) }
  const res=await POST(request()); assert.equal(res.status,200); assert.deepEqual(await res.json(),{ok:true}); assert.equal(count,1)
})
test('rechaza JSON inválido, origen ajeno, tamaño excesivo y honeypot sin enviar correos', async () => {
  assert.equal((await POST(new NextRequest('http://localhost:3000/api/contacto',{method:'POST',headers:{'content-type':'application/json'},body:'{'}))).status,400)
  assert.equal((await POST(request(payload,{origin:'https://otro.example.test'}))).status,403)
  assert.equal((await POST(request({...payload,message:'x'.repeat(18000)}))).status,413)
  assert.equal((await POST(request({...payload,website:'spam'}))).status,400)
  const res=await POST(request({...payload,email:'bad'})); assert.equal(res.status,400); assert.match((await res.json()).errors.email,/correo/)
})
test('errores de red, upstream fallido y falso éxito nunca exponen errores internos', async () => {
  for (const upstream of [async()=>{throw Error('secreto interno')}, async()=>Response.json({detail:'secreto interno'},{status:500}), async()=>Response.json({})]) {
    global.fetch=upstream; const res=await POST(request()); assert.equal(res.status,502); assert.doesNotMatch(JSON.stringify(await res.json()),/secreto/)
  }
})
test('solicitudes concurrentes y reintentos aceptados no duplican la notificación', async () => {
  let count=0
  global.fetch=async()=>{count++; await new Promise(resolve=>setTimeout(resolve,10)); return Response.json({ok:true})}
  const header={'idempotency-key':'prueba-duplicada'}
  const [a,b]=await Promise.all([POST(request(payload,header)),POST(request(payload,header))]); assert.equal(a.status,200); assert.equal(b.status,200)
  assert.equal((await POST(request(payload,header))).status,200); assert.equal(count,1)
})
test('un envío fallido permite volver a intentar; el límite por instancia rechaza el sexto intento', async () => {
  let count=0
  const call=()=>{count++; return Promise.resolve(count>1)}
  assert.equal(await deliverOnce('retry-test',call),false); assert.equal(await deliverOnce('retry-test',call),true); assert.equal(count,2)
  for(let n=0;n<5;n++) assert.equal(allowContact('limit-test'),true)
  assert.equal(allowContact('limit-test'),false)
})
test('modo Resend sustituye a Django y envía un interno y una confirmación sin duplicarlos', async () => {
  process.env.CONTACT_DELIVERY='resend'; process.env.CONTACT_CONFIRMATION_ENABLED='true'; process.env.RESEND_API_KEY='test-only'; process.env.RESEND_FROM_EMAIL='Prueba <sender@example.test>'
  const mails=[]
  global.fetch=async(url,init)=>{assert.equal(url,'https://api.resend.com/emails'); mails.push(JSON.parse(init.body)); assert.match(init.headers['Idempotency-Key'],/-(internal|confirmation)$/); return Response.json({id:`mock-${mails.length}`})}
  const res=await POST(request({...payload,name:'Prueba Resend'})); assert.equal(res.status,200); assert.equal(mails.length,2)
  assert.equal(mails[0].subject,'Nueva solicitud de demo | Escuela de prueba'); assert.match(mails[0].text,/utm_source/)
  assert.equal(mails[1].subject,'Recibimos tu solicitud de demo | Alumnix'); assert.doesNotMatch(mails[1].text,/utm_source|Teléfono/); assert.equal(mails[1].reply_to,'contacto@alumnix.com.ar'); assert.match(mails[1].html,/cid:alumnix-logo/); assert.ok(mails[1].attachments[0].content)
})
test('plantillas escapan HTML, incluyen texto plano y no agregan datos de campaña al interesado', () => {
  const data=contactSchema.parse(payload)
  const mail=confirmationEmail({...data,name:'<script>falso</script>'}); assert.doesNotMatch(mail.html,/<script>/); assert.match(mail.html,/&lt;script&gt;/); assert.match(mail.text,/Tu colegio digital/)
  assert.match(internalEmail(data,'fecha de prueba').text,/Cargo: Directivo/)
})
test('los nueve eventos son locales y descartan propiedades personales o identificadores arbitrarios', () => {
  global.window=new EventTarget(); const recorded=[]; window.addEventListener('alumnix:conversion',e=>recorded.push(e.detail))
  for(const name of conversionEvents) recordConversionEvent(name,{location:'contacto',element:'contact-form',interaction:'click',email:'privado@example.test',name:'Dato privado'})
  assert.equal(recorded.length,9); assert.doesNotMatch(JSON.stringify(recorded),/privado|Dato privado/)
  recordConversionEvent('form_error',{location:'email@example.test',element:'Ana privada',interaction:'mensaje privado'})
  assert.deepEqual(recorded.at(-1),{name:'form_error'})
})

test('confirmación deshabilitada no envía otro correo; falta de credenciales falla antes de contactar proveedores', async () => {
  let count=0
  global.fetch=async()=>{count++;return Response.json({ok:true})}
  assert.equal((await POST(request({...payload,name:'Sin confirmación'}))).status,200); assert.equal(count,1)
  process.env.CONTACT_CONFIRMATION_ENABLED='true'
  assert.equal((await POST(request({...payload,name:'Sin credenciales'}))).status,502); assert.equal(count,1)
})
test('fallo de confirmación no reenvía un lead ya aceptado ni expone datos', async () => {
  process.env.CONTACT_DELIVERY='resend'; process.env.CONTACT_CONFIRMATION_ENABLED='true'; process.env.RESEND_API_KEY='test-only'; process.env.RESEND_FROM_EMAIL='Prueba <sender@example.test>'
  let count=0; const warnings=[]; const oldWarn=console.warn; console.warn=(message)=>warnings.push(message)
  global.fetch=async()=>{count++; return count===1 ? Response.json({id:'mock-internal'}) : Response.json({message:'error privado'},{status:500})}
  try { const data={...payload,name:'Confirmación fallida'}; const headers={'idempotency-key':'confirmation-failure'}
    assert.equal((await POST(request(data,headers))).status,200); assert.equal((await POST(request(data,headers))).status,200)
    assert.equal(count,2); assert.deepEqual(warnings,['contact_confirmation_failed'])
  } finally { console.warn=oldWarn }
})

test('diagnóstico distingue configuración, conexión y respuesta Django sin registrar datos ni secretos', async () => {
  const logs=[]; const originalError=console.error
  console.error=(...args)=>logs.push(args)
  let calls=0
  try {
    delete process.env.DJANGO_URL; delete process.env.NEXT_PUBLIC_DJANGO_URL
    assert.equal((await POST(request())).status,502)
    assert.equal(logs.at(-1)[1].reason,'django_url_missing')
    process.env.DJANGO_URL='URL inválida privada'
    assert.equal((await POST(request())).status,502)
    assert.equal(logs.at(-1)[1].reason,'django_url_invalid')
    process.env.DJANGO_URL='https://django.example.test'
    for (const [mock,reason,status] of [
      [async()=>{throw Error('clave y detalle privados')},'django_connection_failed',undefined],
      [async()=>{throw new DOMException('detalle privado','TimeoutError')},'django_timeout',undefined],
      [async()=>Response.json({detail:'detalle privado'},{status:502}),'django_http_error',502],
      [async()=>new Response('respuesta privada'),'django_acknowledgement_missing',200],
    ]) {
      global.fetch=async(...args)=>{calls++;return mock(...args)}
      assert.equal((await POST(request())).status,502)
      assert.deepEqual(logs.at(-1),['contact_delivery_failed',{reason,...(status===undefined?{}:{status})}])
    }
    assert.equal(calls,4)
    process.env.CONTACT_CONFIRMATION_ENABLED='true'
    assert.equal((await POST(request())).status,502)
    assert.equal(logs.at(-1)[1].reason,'resend_configuration_missing')
    assert.equal(calls,4)
    assert.doesNotMatch(JSON.stringify(logs),/privad|Ana|Escuela|demo@|https:|utm_|clave/)
  } finally { console.error=originalError }
})
