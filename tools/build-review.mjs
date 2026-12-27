// Bundle the exact turn logic used by the ride for offline inspection.
import {chromium} from 'playwright-core'
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
const config=JSON.parse(readFileSync('tools/review-maps.json','utf8'))
for(const [id,map] of Object.entries(config)){
  if(map.group==='Imported rides')map.scene=JSON.parse(readFileSync('routes/authored/'+id+'.json')).scene
}
const browser=await chromium.launch({executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({ignoreHTTPSErrors:true})
await page.routeWebSocket('**/*',()=>{})
await page.addInitScript(()=>sessionStorage.setItem('rowing.testMaps','1'))
await page.goto(process.env.BASE??'https://localhost:8443/')
const maps=await page.evaluate(async maps=>{
const {Voyage}=await import('/src/game/course.ts')
const {network,extraScenes}=await import('/src/testScenes.ts')
const {SceneDatabase}=await import('/src/noclip/SceneDatabase.ts')
const db=new SceneDatabase(extraScenes)
const {courseFor}=await import('/src/maps.ts')
for(const [id,map] of Object.entries(maps)){
  const course=map.group==='Hyrule'||map.scene?.startsWith('WorldOfWarcraft/') ? network(id) : courseFor(map.scene??'Stillwater/'+id)
  const v=new Voyage(course,{getItem:()=>null,setItem:()=>{}})
  const geometry=JSON.stringify([course.scene,course.paths,course.nodes,course.turns,course.portals])
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(geometry))
  map.revision=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
  map.scene=course.scene
  map.name=map.group==='Original rides'?course.name:db.getSceneDescForId(course.scene)?.name
  if(!map.name)throw Error('Missing scene name for '+course.scene)
  map.turns={}
  map.portals=course.portals??{}
  for(const key of v.tracks.keys()){
    v.place(key,0)
    map.turns[key]=map.portals[v.to]?[]:v.exits.map(to=>v.to+'>'+to)
  }
}
return maps
},config)
const html=readFileSync('tools/review-gallery.html','utf8')
writeFileSync('scout/route-review/routes.js','window.maps='+JSON.stringify(maps))
writeFileSync('scout/route-review/index.html',html)
writeFileSync('scout/route-review/editor.js',readFileSync('tools/review-editor.js'))
}finally{await browser.close()}
