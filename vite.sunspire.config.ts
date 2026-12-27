import { readFileSync } from 'node:fs'
import { defineConfig, mergeConfig } from 'vite'
import base, { pwaAssets } from './vite.config'
import soundtrack from './soundtracks/sunspire.json'

// Use an allowlist. The normal public directory also contains local test maps.
export default mergeConfig(base,defineConfig({
  publicDir:false,
  build:{outDir:'dist-sunspire'},
  plugins:[{
    name:'sunspire-assets',
    transformIndexHtml(html) {
      return html.replace('<title>Stillwater • Rowing</title>','<title>Sunspire Island • Stillwater</title>')
    },
    buildStart(){
      for(const fileName of [
        'icon.svg','fontello.woff2','noclip-LICENSE.txt','thumbnails/Sunspire.jpg',...pwaAssets,
        'music/'+soundtrack.music,...soundtrack.tracks.map(t=>'sounds/'+t.file),
      ]) this.emitFile({type:'asset',fileName,source:readFileSync('public/'+fileName)})
    },
    generateBundle(_,bundle) {
      for(const chunk of Object.values(bundle))if(chunk.type==='chunk')
        for(const id of Object.keys(chunk.modules))
          if(/\/(surveys|routes|plans)\/.*\.json$|\/noclip\/(upstreamScenes|WiiSports\/)/.test(id))
            this.error('Test map included in standalone island: '+id)
    },
  }],
}))
