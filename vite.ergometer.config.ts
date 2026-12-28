import { readFileSync } from 'node:fs'
import { defineConfig, mergeConfig } from 'vite'
import base from './vite.config'
import rideMusic from './src/game/rideMusic.json'
import { buildPlugin } from './tools/ergometer-plugin.mjs'

// The web site for Ergometer Space (https://ergometer-space.org): the eight
// original maps, moved by a rowing machine (see src/ergometer.ts), and the
// plugin that shows them. GitHub Pages hosts it, see .github/workflows/pages.yml.
const original='https://traverseda.github.io/rowing/'
const source='https://github.com/tijmenvangulik/rowing3d'
const rides={aurora:'Aurora',sunspire:'Sunspire',coral:'CoralBay',copper:'Copper',lanterns:'Lanterns',
  crownmere:'Crownmere',meridian:'Meridian',monsoon:'Monsoon'}

function replace(html:string,from:string|RegExp,to:string) {
  const result=html.replace(from,to)
  if(result===html) throw Error('Review the Ergometer Space page near '+from)
  return result
}

export default mergeConfig(base,defineConfig({
  // Relative, so the same build works on GitHub Pages and on a local web site.
  base:'./',
  publicDir:false,
  build:{outDir:'dist-ergometer',emptyOutDir:true},
  // Ergometer Space runs on another address and reads the plugin file.
  preview:{port:8090,strictPort:true,cors:true},
  plugins:[{
    name:'ergometer-assets',
    transformIndexHtml:{order:'pre',handler(html) {
      html=replace(html,/ *<link rel="canonical".*\n/,'')
      html=replace(html,/ *<meta (property="og|name="twitter).*\n/g,'')
      html=replace(html,/ *<link rel="manifest".*\n/,'')
      html=replace(html,/<a href="[^"]*blog\/">Devlog<\/a>/,
        `<a href="${original}" target="_blank" rel="noopener">Original game by traverseda</a>`)
      return replace(html,'<a href="https://github.com/traverseda/rowing">Source</a>',
        `<a href="${source}" target="_blank" rel="noopener">Source</a>`)
    }},
    buildStart() {
      const files=new Set(['icon.svg','fontello.woff2','noclip-LICENSE.txt',...rideMusic.map(file=>'music/'+file)])
      for(const [mix,scene] of Object.entries(rides)) {
        const {music,tracks}=JSON.parse(readFileSync('soundtracks/'+mix+'.json','utf8'))
        if(!rideMusic.includes(music)) this.error('Add '+music+' to src/game/rideMusic.json')
        files.add('thumbnails/'+scene+'.jpg')
        for(const track of tracks) files.add('sounds/'+track.file)
      }
      for(const fileName of files) this.emitFile({type:'asset',fileName,source:readFileSync('public/'+fileName)})
      this.emitFile({type:'asset',fileName:'plugin/Rowing3dGame.json',source:buildPlugin()})
      this.emitFile({type:'asset',fileName:'LICENSE.txt',source:readFileSync('LICENSE')})
    },
    generateBundle(_,bundle) {
      for(const chunk of Object.values(bundle)) if(chunk.type==='chunk')
        for(const id of Object.keys(chunk.modules))
          if(/\/(surveys|routes|plans)\/.*\.json$|\/noclip\/(upstreamScenes|WiiSports\/)/.test(id))
            this.error('Test map included in the Ergometer Space build: '+id)
    },
  }],
}))
