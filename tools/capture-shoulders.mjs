// Run against the project HTTPS server. Capture each physical path once.
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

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
const browser=await chromium.launch({
  executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
  args:['--enable-unsafe-swiftshader']
})
const dir='scout/route-review/shoulder'
try{
  for(const id of ids){
    const scene=scenes.get(id)
    const page=await browser.newPage({ignoreHTTPSErrors:true,viewport:{width:576,height:324}})
    try{
      await page.routeWebSocket('**/*',()=>{})
      await page.addInitScript(()=>sessionStorage.setItem('rowing.testMaps','1'))
      page.on('pageerror',e=>console.log(id,e.message.slice(0,120)))
      await page.goto((process.env.BASE??'https://localhost:8443/')+'?scout=review&mapReview='+id+'#'+scene)
      await page.waitForFunction(scene=>window.scout&&window.reviewPilot?.voyage.course.scene===scene,scene,{timeout:120000})
      await page.waitForTimeout(450)
      const data=await page.evaluate(async()=>{
        const {coverage}=await import('/tools/route-coverage.mjs')
        const {fx,fy,trails,show}=coverage(window)
        const canvas=document.createElement('canvas')
        canvas.width=576;canvas.height=324
        const ctx=canvas.getContext('2d')
        const frames=trails.flatMap(t=>t.shots.map(s=>[t.key,s.fraction,s.variant]))
        window.batch=async start=>{
          const results=[]
          await new Promise(resolve=>requestAnimationFrame(function next(){
            const i=start+results.length
            show(...frames[i])
            requestAnimationFrame(()=>{
              ctx.drawImage(main.canvas,0,0,576,324)
              results.push(canvas.toDataURL('image/jpeg',.88).split(',')[1])
              if(results.length===12 || i+1===frames.length)resolve()
              else next()
            })
          }))
          return results
        }
        return {fx,fy,trails,n:frames.length}
      })
      console.log(id,data.n,data.fx,data.fy)
      mkdirSync(join(dir,id),{recursive:true})
      for(let i=0;i<data.n;i+=12){
        const batch=await page.evaluate(i=>window.batch(i),i)
        batch.forEach((jpg,j)=>writeFileSync(join(dir,id,(i+j)+'.jpg'),Buffer.from(jpg,'base64')))
      }
      writeFileSync(join(dir,id,'frames.js'),'window.framesByRide['+JSON.stringify(id)+']='+JSON.stringify({...data,scene},(_,v)=>typeof v==='number'?+v.toFixed(6):v))
      console.log(id,'done')
    }catch(e){console.error(id,e);process.exitCode=1}finally{await page.close()}
  }
}finally{await browser.close()}
