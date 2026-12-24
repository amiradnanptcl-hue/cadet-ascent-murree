// Run from the repository root. Add --live after publishing to compare deployed bytes.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, relative } from 'node:path'

const root = 'docs'
const base = new URL('https://amiradnanptcl-hue.github.io/cadet-ascent-murree/')
const manifest = new Map()
const referenced = new Set()
function collect(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = join(dir,entry.name)
    if (entry.isDirectory()) collect(path)
    else {
      const data = readFileSync(path)
      assert(data.length && entry.isFile(), path)
      manifest.set(relative(root,path).replaceAll('\\','/'), data)
    }
  }
}
collect(root)
function resolveAsset(spec,from) {
  const url = new URL(spec,new URL(from,base))
  assert(url.href.startsWith(base.href), 'Escapes the Pages project folder: ' + spec)
  const key = decodeURIComponent(url.pathname.slice(base.pathname.length))
  const bytes = manifest.get(key)
  assert(bytes, 'Missing file: ' + key)
  if (url.searchParams.has('v')) {
    const digest = createHash('sha1').update(bytes).digest('hex')
    assert.equal(url.searchParams.get('v'),digest.slice(0,10),'Stale cache tag for '+key)
  }
  referenced.add(key)
}
for (const name of ['index.html','alpine/index.html']) {
  const html = manifest.get(name).toString()
  for (const [,spec] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    if (spec!==base.href) resolveAsset(spec,name)
  }
  const social = new Map([...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)].map(m=>[m[1],m[2]]))
  assert(html.includes('<link rel="canonical" href="'+base.href+'">'))
  assert.equal(social.get('og:url'),base.href)
  assert.equal(social.get('twitter:card'),'summary_large_image')
  assert.equal(social.get('og:image:width'),'1200')
  assert.equal(social.get('og:image:height'),'630')
  for (const key of ['og:image','og:image:secure_url','twitter:image']) {
    const image=social.get(key)
    assert(image.startsWith(base.href))
    assert.equal(image,social.get('og:image'))
    resolveAsset(image,name)
  }
  for (const key of ['og:title','og:description','og:image:alt','twitter:title','twitter:image:alt']) assert(social.get(key))
  assert(html.indexOf('vendor/three.min.js') < html.indexOf('academy.js'))
}
for (const [,spec] of manifest.get('ascent.css').toString().matchAll(/url\(([^)]+)\)/g)) {
  if (!spec.startsWith('data:')) resolveAsset(spec.replace(/["']/g,''),'ascent.css')
}
for (const key of manifest.keys()) {
  if (!key.endsWith('index.html') && key!=='.nojekyll') assert(referenced.has(key),'Unused file: '+key)
}
for (const [,path] of readFileSync('README.md','utf8').matchAll(/<img src="([^"]+)"/g)) {
  assert(path.startsWith('docs/') && manifest.has(path.slice(5)), 'Missing README image: '+path)
}
console.log('Verified both entry points, '+referenced.size+' dependencies, social metadata and README images.')
if (process.argv.includes('--live')) {
  const work=[...manifest.entries()].filter(([k])=>k!=='.nojekyll')
  await Promise.all(Array.from({length:4},async()=>{
    while(work.length){
      const [path,bytes]=work.shift()
      const url=new URL(path.replace(/index\.html$/,''),base)
      const res=await fetch(url,{signal:AbortSignal.timeout(30000)})
      assert.equal(res.status,200,url.href)
      const deployed=Buffer.from(await res.arrayBuffer())
      assert(deployed.equals(bytes),'Unexpected deployed bytes: '+path)
    }
  }))
  console.log('Live files match local files.')
}
