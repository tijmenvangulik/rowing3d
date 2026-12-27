// Check the full GitHub Pages artifact, without playing audio or loading remote maps.
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync,openSync,readSync,closeSync} from 'node:fs'
import {join} from 'node:path'
const root=process.env.PAGES_OUT_DIR??'dist'
const prefix=process.env.VITE_BASE_PATH??'/rowing/'
const site='https://traverseda.github.io'+prefix
const html=readFileSync(join(root,'index.html'),'utf8')
assert.ok(html.includes('href="'+prefix+'blog/"'))
// Social crawlers read static HTML without executing the game.
const meta=new Map([...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)].map(m=>[m[1],m[2]]))
const cardURL=site+'share/stillwater-aurora.jpg'
assert.equal(meta.get('og:image'),cardURL)
assert.equal(meta.get('twitter:image'),cardURL)
assert.equal(meta.get('twitter:card'),'summary_large_image')
assert.equal(meta.get('og:image:type'),'image/jpeg')
assert.equal(meta.get('og:image:width'),'1200')
assert.equal(meta.get('og:image:height'),'630')
for(const key of ['og:title','og:description','og:image:alt','twitter:image:alt'])assert.ok(meta.get(key),'Missing share metadata: '+key)
const card=readFileSync(join(root,'share/stillwater-aurora.jpg'))
assert.equal(card.readUInt16BE(0),0xffd8,'Share image must be a JPEG')
let cardSize
for(let offset=2;offset+9<card.length;) {
  assert.equal(card[offset],0xff,'Invalid JPEG marker')
  const marker=card[offset+1],length=card.readUInt16BE(offset+2)
  if(marker===0xc0||marker===0xc2){cardSize=[card.readUInt16BE(offset+7),card.readUInt16BE(offset+5)];break}
  assert.ok(length>=2,'Invalid JPEG marker length')
  offset+=2+length
}
assert.deepEqual(cardSize,[1200,630],'Share image dimensions must match the metadata')
assert.ok(card.length<1_000_000,'Keep the share image below 1 MB')
assert.equal(existsSync(join(root,'data')),false,'Do not publish local test data')
assert.ok(html.includes('rel="manifest" href="'+prefix+'manifest.webmanifest"'),'Missing install manifest link')
const manifestURL=new URL('manifest.webmanifest',site)
const manifest=JSON.parse(readFileSync(join(root,'manifest.webmanifest'),'utf8'))
assert.equal(manifest.name,'Stillwater')
assert.equal(manifest.display,'standalone')
assert.equal(new URL(manifest.scope,manifestURL).href,site)
assert.equal(new URL(manifest.start_url,manifestURL).href,site)
assert.equal(new URL(manifest.id,manifestURL).href,site)
for(const size of [192,512]) {
  const icon=manifest.icons.find(icon=>icon.sizes===size+'x'+size)
  assert.ok(icon,'Missing launcher icon: '+size)
  assert.equal(icon.type,'image/png')
  const url=new URL(icon.src,manifestURL)
  assert.ok(url.href.startsWith(site),'Launcher icon escapes app scope')
  const png=readFileSync(join(root,url.pathname.slice(prefix.length)))
  assert.equal(png.subarray(1,4).toString(),'PNG','Launcher icon must be PNG')
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[size,size])
}
assert.ok(manifest.icons.some(icon=>icon.purpose?.split(' ').includes('maskable')),'Missing adaptive launcher icon')
const maps=['Aurora','Sunspire','CoralBay','Copper','Lanterns','Crownmere','Meridian','Monsoon']
const thumbnails=readdirSync(join(root,'thumbnails'))
for(const map of maps)assert.ok(thumbnails.includes(map+'.jpg'),'Missing original thumbnail: '+map)
for(const file of ['basis_transcoder.wasm','librw.wasm'])
  assert.ok(existsSync(join(root,file)),'Missing test-catalog support file: '+file)
assert.ok(readdirSync(join(root,'assets')).some(file=>/^testScenes-.*\.js$/.test(file)),'Missing lazy test-map catalog')
for(const path of ['blog/index.html','docs/devlog/monsoon/index.html','docs/vistas/index.html','docs/maps.html','docs/coral.svg','docs/aurora.svg','docs/sunspire.svg','icon.svg','fontello.woff2','noclip-LICENSE.txt'])
  assert.ok(existsSync(join(root,path)),'Missing published file: '+path)
assert.ok(readdirSync(join(root,'assets')).some(f=>f.endsWith('.wasm')),'Missing renderer WebAssembly')
for(const file of readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html'))) {
  const source=readFileSync(join(root,file),'utf8')
  assert.ok(!source.includes('%BASE_URL%'),'Unexpanded deployment prefix: '+file)
  for(const [,ref] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url=new URL(ref,new URL(file,site))
    if(url.origin!==new URL(site).origin)continue
    assert.ok(url.pathname.startsWith(prefix),'Link escapes deployment prefix: '+file+' → '+ref)
    let path=decodeURIComponent(url.pathname.slice(prefix.length))
    if(path===''||path.endsWith('/'))path+='index.html'
    assert.ok(existsSync(join(root,path)),'Missing link target: '+file+' → '+ref)
  }
}
// LFS pointers are text, not deployable recordings. Inspect the container header only.
for(const file of readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.ogg'))) {
  const fd=openSync(join(root,file),'r'),header=Buffer.alloc(4)
  try {readSync(fd,header,0,4,0)}finally{closeSync(fd)}
  assert.equal(header.toString(),'OggS','Unresolved or invalid audio file: '+file)
}
console.log('Pages artifact checks pass: original rides, lazy test catalog, devlog links and images, deployment prefix, and local audio containers')
