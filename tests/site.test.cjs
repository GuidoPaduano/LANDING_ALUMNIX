/* eslint-disable @typescript-eslint/no-require-imports -- Runner Node exclusivo de pruebas. */
const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const Module = require('node:module')
const resolve = Module._resolveFilename
Module._resolveFilename = function(id,...rest){return resolve.call(this,id.startsWith('@/')?path.join(__dirname,'..',id.slice(2)):id,...rest)}
require.extensions['.ts']=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,file)
const {canIndex,siteUrl}=require('../lib/site.ts')
const robots=require('../app/robots.ts').default
const sitemap=require('../app/sitemap.ts').default

test('solo producción indexa; preview sigue bloqueado aunque se intente habilitar por variable',()=>{
 assert.equal(canIndex({VERCEL_ENV:'production'}),true)
 assert.equal(canIndex({VERCEL_ENV:'preview',ALLOW_INDEXING:'true'}),false)
 assert.equal(canIndex({VERCEL_ENV:'development'}),false)
 assert.equal(canIndex({}),false)
 assert.equal(canIndex({ALLOW_INDEXING:'true'}),true)
})
test('robots y sitemap coherentes con dominio canónico y entorno, sin fechas inventadas',()=>{
 const saved={...process.env}
 try{
  process.env.VERCEL_ENV='production'
  assert.equal(robots().sitemap,siteUrl+'/sitemap.xml');assert.equal(robots().rules.allow,'/');assert.equal(robots().rules.disallow,'/api/')
  assert.deepEqual(sitemap().map(x=>x.url),[siteUrl]);assert.equal(sitemap()[0].lastModified,undefined)
  process.env.VERCEL_ENV='preview'
  assert.equal(robots().rules.disallow,'/');assert.equal(robots().sitemap,undefined);assert.deepEqual(sitemap(),[])
 }finally{process.env=saved}
})
