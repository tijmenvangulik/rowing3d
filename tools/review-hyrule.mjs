// Run against Vite. Capture each physical trail in both directions.
// Use short steps to inspect doors, fences and turns before signing off.
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir=process.env.OUT??'/tmp/hyrule-review'
const step=Number(process.env.STEP??4)
if(!(step>0)) throw Error('STEP must be positive')
mkdirSync(dir,{recursive:true})
const ids=process.argv.slice(2)
const scenes=new Map()
for(const file of readdirSync('plans/hyrule').filter(f=>f.endsWith('.json'))){
  const id=file.slice(0,-5)
  scenes.set(id,'oot3d/'+id)
}
if(!ids.length) ids.push(...scenes.keys())
for(const file of readdirSync('routes/authored').filter(f=>f.endsWith('.json'))){
  const {scene}=JSON.parse(readFileSync(join('routes/authored',file),'utf8'))
  if(!scene.startsWith('oot3d/')) scenes.set(file.slice(0,-5),scene)
}
for(const id of ['Aurora','Sunspire','CoralBay','Copper','Lanterns','Meridian','Crownmere','Monsoon'])
  scenes.set(id,'Stillwater/'+id)
if(ids.length===1 && ids[0]==='--all') ids.splice(0,1,...scenes.keys())
const filter=process.env.EDGE
const sample=process.env.SAMPLE==='1'
const browser=await chromium.launch({
  executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
  args:['--enable-unsafe-swiftshader']
})
try {
  const page=await browser.newPage({viewport:{width:320,height:192}})
  await page.routeWebSocket('**/*',()=>{})
  await page.addInitScript(()=>sessionStorage.setItem('rowing.testMaps','1'))
  for(const id of ids) {
    const url=new URL(process.env.BASE??'http://127.0.0.1:5173/')
    const scene=scenes.get(id)
    if(!scene) throw Error('Unknown ride '+id)
    url.searchParams.set('scout','review')
    // A hash-only navigation would keep the preceding scene alive.
    url.searchParams.set('mapReview',id)
    url.hash=scene
    await page.goto(url.href)
    await page.waitForFunction(scene=>window.scout && window.reviewPilot?.voyage.course.scene===scene,scene,{timeout:120000})
    if(process.env.OVERHEAD) await overhead(page,id)
    const count=await page.evaluate(({step,filter,sample})=>{
      const ride=window.reviewPilot.voyage
      const frames=[]
      for(const [key,track] of ride.tracks) {
        if(filter && !key.includes(filter)) continue
        const count=sample?2:Math.max(2,Math.ceil(track.length/step))
        for(let i=0;i<count;i++) {
          const fraction=sample?[.1,.87][i]:i/count
          frames.push({key,d:fraction*track.length,fraction})
        }
      }
      const sheet=document.createElement('canvas')
      sheet.width=6*320
      sheet.height=6*216
      const ctx=sheet.getContext('2d')
      window.contactSheet=async start=>{
        ctx.fillStyle='#071624'
        ctx.fillRect(0,0,sheet.width,sheet.height)
        ctx.font='15px monospace'
        ctx.fillStyle='white'
        for(const [i,{key,d,fraction}] of frames.slice(start,start+36).entries()) {
          window.scout(key,fraction)
          const x=i%6*320,y=Math.floor(i/6)*216
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
            ctx.drawImage(main.canvas,x,y,320,192)
            ctx.fillText(key+'  '+d.toFixed(1)+' m',x+6,y+210)
            resolve()
          })))
        }
        return sheet.toDataURL('image/jpeg',.91).split(',')[1]
      }
      return frames.length
    },{step,filter,sample})
    if(!count) throw Error(id+' has no matching approaches')
    for(let i=0;i<count;i+=36) {
      const data=await page.evaluate(i=>window.contactSheet(i),i)
      writeFileSync(join(dir,id+'-'+String(i/36).padStart(2,'0')+'.jpg'),Buffer.from(data,'base64'))
    }
    console.log(id,count,'views')
  }
} finally {await browser.close()}

// Project the route at each point's height onto a square, straight-down
// camera. Roofs can hide the ground. Use slices to check stacked paths.
async function overhead(page,id){
  await page.setViewportSize({width:820,height:820})
  const images=await page.evaluate(async()=>{
    const v=window.reviewPilot.voyage
    const points=v.trails.flatMap(t=>t.track.points)
    const bounds=[0,1,2].map(i=>[Math.min(...points.map(p=>p[i])),Math.max(...points.map(p=>p[i]))])
    const [x,,z]=bounds.map(([a,b])=>(a+b)/2)
    const span=Math.max(...bounds.map(([a,b])=>b-a))
    const camera=window.main.viewer.camera
    const h=bounds[1][1]+.57*span*camera.projectionMatrix[5]
    const scale=v.course.units?32:100
    window.scout([-z*scale,-x*scale,h*scale,0,-90])
    await new Promise(resolve=>setTimeout(resolve,650))
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=820
    const ctx=canvas.getContext('2d')
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      ctx.drawImage(window.main.canvas,0,0,820,820)
      resolve()
    })))
    const capture=()=>canvas.toDataURL('image/jpeg',.93).split(',')[1]
    const plain=capture()
    for(const {track,to} of v.trails){
      ctx.beginPath()
      for(const [u,y,w] of track.points){
        const f=410*camera.projectionMatrix[5]/(h-y)
        ctx.lineTo(410+(u-x)*f,410+(w-z)*f)
      }
      ctx.lineWidth=2
      ctx.strokeStyle=v.course.portals?.[to]?'cyan':'#ff4488'
      ctx.stroke()
    }
    return {plain,route:capture()}
  })
  for(const [name,data] of Object.entries(images))
    writeFileSync(join(dir,id+'-'+name+'.jpg'),Buffer.from(data,'base64'))
  await page.setViewportSize({width:320,height:192})
}
