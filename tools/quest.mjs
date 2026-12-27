import { questVersion } from './quest-version.mjs'
import { createServer } from 'vite'
import { execFileSync } from 'node:child_process'
import { mkdirSync, existsSync } from 'node:fs'
import { homedir, networkInterfaces } from 'node:os'
import { join } from 'node:path'
import { createServer as listenTCP } from 'node:net'

const domain='azrael.lan'
const dir=join(process.env.XDG_CACHE_HOME || join(homedir(),'.cache'),'stillwater')
mkdirSync(dir,{recursive:true,mode:0o700})
const key=join(dir,'lan-key.pem'),cert=join(dir,'lan-cert.pem')
if(!existsSync(key) || !existsSync(cert) ||
   !validCertificate()) {
  execFileSync('openssl',['req','-x509','-newkey','ec','-pkeyopt','ec_paramgen_curve:P-256',
    '-nodes','-days','365','-subj','/CN='+domain,'-addext','subjectAltName=DNS:'+domain+',DNS:azrael.local,DNS:localhost,IP:127.0.0.1',
    '-keyout',key,'-out',cert])
}
function validCertificate() {
  try {
    execFileSync('openssl',['x509','-in',cert,'-checkend','3600','-noout'])
    return true
  } catch { return false }
}
const interfaces=networkInterfaces()
const wifi=Object.entries(interfaces).find(([name,addrs])=>
  name.startsWith('wl') && addrs.some(addr=>addr.family==='IPv4'))
const host=process.env.QUEST_HOST ?? '0.0.0.0'
const counters={
  name:'quest-frame-counters',
  configureServer(server) {
    server.middlewares.use('/__rowing/frames',(req,res)=>{
      const q=new URL(req.url,'https://azrael.local').searchParams
      const values=['fps','gap','expected','drawn','filtered','cpu','hz'].map(k=>Number(q.get(k)??NaN))
      if(req.method!=='POST' || !values.every(Number.isSafeInteger)) return res.writeHead(400).end()
      const [fps,gap,expected,drawn,filtered,cpu,hz]=values
      const mode=q.get('solo')==='true'?'boat only':'full scene'
      const rev=q.get('rev')??''
      const version=/^[a-f0-9]{6}(-\d+)?$/.test(rev)?rev:'unversioned'
      const field=key=>(q.get(key)??'').replace(/[^a-zA-Z0-9_./{}":,-]/g,'').slice(0,180)
      const eyes=q.has('checked')?
        ` | session samples ${field('checked')} missed ${field('missed')} black L/R/both ${field('left')}/${field('right')}/${field('both')}`+
        (field('last')?' last '+field('last'):''):''
      console.log(`XR [${version}] ${field('scene')} ${field('path')} ${mode}: ${fps} fps at ${hz || '?'} Hz, longest gap ${gap} ms, JS ${cpu} ms, cockpit ${drawn}/${expected} eyes, AA ${filtered}${eyes}`)
      res.writeHead(204).end()
    })
  },
}
const server=await createServer({plugins:[questVersion(),counters],cacheDir:'node_modules/.vite-quest',server:{
  headers:{'Cache-Control':'no-store'},
  host,allowedHosts:[domain,'azrael.local'],port:8443,strictPort:true,https:{key,cert},
}})
await server.listen()
// mDNS can prefer IPv6 on the headset.
// Reuse Vite's TLS and WebSocket handling on those specific addresses.
if(wifi && !process.env.QUEST_HOST) {
  const extra=new Set()
  for(const addr of wifi[1]) if(addr.family==='IPv6')
    extra.add(addr.address+(addr.scopeid?'%'+wifi[0]:''))
  for(const address of extra) {
    const listener=listenTCP(socket=>server.httpServer.emit('connection',socket))
    listener.on('error',error=>console.warn('Additional Quest listener:',error.message))
    listener.listen(8443,address)
  }
}
console.log('Quest Browser: https://'+domain+':8443/')
