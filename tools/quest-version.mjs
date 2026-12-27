import { randomBytes } from 'node:crypto'

// Give the browser new module URLs without changing Vite's module IDs or
// the page origin used for profiles, ride history and exploration.
export function questVersion() {
  const next=()=>randomBytes(3).toString('hex')
  let revision=next()
  return {
    name:'quest-version',
    handleHotUpdate() { revision=next() },
    configureServer(server) {
      server.middlewares.use((req,res,proceed)=>{
        req.url=req.url.replace(/^\/__ride\/[a-f0-9]{6}(?:-\d+)?\//,'/')
        proceed()
      })
    },
    transformIndexHtml: {
      order:'post',
      handler(html,ctx) {
        if(ctx.path!=='/index.html') return
        const fresh=new URL(ctx.originalUrl??ctx.path,'https://azrael.lan').searchParams.get('fresh')
        const prefix='/__ride/'+revision+(fresh && /^\d+$/.test(fresh)?'-'+fresh:'')
        const imports=Object.fromEntries(['/src/','/rust/','/routes/','/soundtracks/','/plans/','/surveys/']
          .map(path=>[path,prefix+path]))
        return {
          html:html.replace('src="/src/main.ts','src="'+prefix+'/src/main.ts'),
          tags:[{tag:'script',attrs:{type:'importmap'},children:JSON.stringify({imports}),injectTo:'head-prepend'}],
        }
      },
    },
  }
}
