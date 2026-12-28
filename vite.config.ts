import {existsSync,readFileSync,readdirSync} from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import music from './src/game/music.json'

export const pwaAssets=['manifest.webmanifest','icons/icon-192.png','icons/icon-512.png']

const maps='public/data/Quake/id1/maps'
const installed=existsSync(maps)?readdirSync(maps).filter(f=>/^[a-zA-Z0-9_-]+\.bsp$/.test(f)).map(f=>f.slice(0,-4)):[]

function rideAssets():Plugin {
  return {
    name:'ride-assets',
    apply:(_,env)=>env.command==='build' && env.mode!=='sunspire' && env.mode!=='ergometer',
    config() {
      return {publicDir:false,build:{
        outDir:'dist',
        rollupOptions:{input:[
          'index.html','blog/index.html','docs/maps.html','docs/vistas/index.html',
          ...readdirSync('docs/devlog',{recursive:true})
            .filter(file=>file.endsWith('index.html')).map(file=>'docs/devlog/'+file),
        ]},
      }}
    },
    buildStart() {
      // Never copy public/data, including local authoring installations.
      const files=new Set(['icon.svg','fontello.woff2','noclip-LICENSE.txt','share/stillwater-aurora.jpg',...pwaAssets,...music.map(m=>'music/'+m.file)])
      for(const file of ['basis_transcoder.wasm','librw.wasm']) files.add(file)
      for(const name of readdirSync('soundtracks').filter(file=>file.endsWith('.json'))) {
        const mix=JSON.parse(readFileSync('soundtracks/'+name,'utf8'))
        const home=mix.scene.startsWith('Stillwater/')
        files.add('thumbnails/'+(home?mix.scene.split('/')[1]:name.slice(0,-5))+'.jpg')
        for(const track of mix.tracks) files.add('sounds/'+track.file)
      }
      for(const fileName of files) this.emitFile({type:'asset',fileName,source:readFileSync('public/'+fileName)})
      for(const name of ['sunspire','coral','aurora']) {
        const fileName='docs/'+name+'.svg'
        this.emitFile({type:'asset',fileName,source:readFileSync(fileName)})
      }
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins:[rideAssets(),{
    name:'standalone-viewer',
    apply:(_,env)=>env.mode==='sunspire' || env.mode==='ergometer',
    config() {
      return {resolve:{alias:{
        './testScenes':new URL('./src/islandOnly.ts',import.meta.url).pathname,
        'noclip-rust-support':new URL('./rust/viewer/index.js',import.meta.url).pathname,
      }}}
    },
    load(id) {
      // Stillwater creates GfxRenderHelper with no scene context. Its optional
      // debug font loader would otherwise pull in an unrelated game archive reader.
      if(id.endsWith('/gfx/helpers/DebugTextDrawer.ts')) return 'export const makeDebugTextDrawer=()=>null'
    },
  }],
  define:{__LOCAL_BSP__:JSON.stringify(installed)},
  optimizeDeps: { entries: ["index.html"] },
  resolve: { preserveSymlinks: true, alias: { 'noclip-rust-support': new URL('./rust/pkg/index.js', import.meta.url).pathname } },
  build: { target: 'es2022' },
})
