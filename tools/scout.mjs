// Capture the actual noclip viewer from a Quake pose or along a compiled route.
import { cameraRisks, inspectionPose } from './clearance.mjs'
import { level } from './levels.mjs'
import { compile } from './plan.mjs'
import { gaps } from './gaps.mjs'
import { chromium } from 'playwright-core'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
const [cmd,map,...args]=process.argv.slice(2)
const shots=[]
let route
if(!/^[a-z0-9_-]+$/i.test(map??'')) throw Error('Supply a map ID')
const draft=process.env.DRAFT?JSON.parse(readFileSync(join('scout',map,'draft.json'))):null
if(cmd==='overhead') {
  if(!args.length) args.push('all','layers')
  if(!args.every(v=>v==='all'||v==='layers'||Number.isFinite(Number(v)))) throw Error('overhead MAP Z ...')
} else if(cmd==='clearance') {
  const world=level(map)
  const plan=draft?.plan??JSON.parse(readFileSync('plans/'+map+'.json'))
  const course=compile(plan,world)
  if(args.length) plan.camera={...plan.camera,side:Number(args[0])}
  for(const [i,r] of cameraRisks(world,course,plan).entries()){
    for(const toward of [false,true]) shots.push({
      pose:inspectionPose(r,toward),label:'C'+(i+1)+' '+r.edge+' '+(toward?r.side:'forward')
    })
  }
  if(!shots.length){ console.log('No camera flags'); process.exit(0) }
} else if(cmd==='gaps') {
  const world=level(map)
  const course=compile(draft?.plan??JSON.parse(readFileSync('plans/'+map+'.json')),world)
  for(const [i,r] of gaps(world,course).entries())
    shots.push({pose:[...r.from,r.yaw,0],label:'#'+(i+1)+' · '+r.distanceMetres+'m'})
} else if(cmd==='look') {
  const [x,y,z,yaw,pitch=0]=args.map(Number)
  if(![x,y,z,pitch].every(Number.isFinite) || (args.length>3&&!Number.isFinite(yaw)))
    throw Error('look MAP X Y Z [YAW [PITCH]]')
  for(const angle of yaw===undefined?[0,90,180,270]:[yaw]) shots.push({pose:[x,y,z,angle,pitch],label:'Yaw '+angle})
} else if(cmd==='ride') {
  const [step='4']=args
  route=map
  if(!(Number(step)>0 && Number(step)<=100)) throw Error('ride MAP [METRES]')
  const course=draft?.course??JSON.parse(readFileSync('routes/authored/'+route+'.json','utf8'))
  const paths=Object.entries(course.paths)
  if(course.turns) for(const [key,path] of Object.entries(course.paths))
    paths.push([key.split('>').reverse().join('>'),path.slice().reverse()])
  for(const [pose,path] of paths) {
    if(args.length>1 && !args.slice(1).includes(pose)) continue
    let length=0
    for(let i=1;i<path.length;i++) length+=Math.hypot(...path[i].map((v,j)=>v-path[i-1][j]))
    const count=Math.ceil(length/Number(step))
    for(let i=0;i<=count;i++) shots.push({pose,fraction:i/count,label:pose+' '+(length*i/count).toFixed(1)+'m'})
  }
} else throw Error('Use look MAP X Y Z [YAW [PITCH]] or ride MAP [METRES]')
if(cmd!=='overhead'&&!shots.length) {
  if(cmd==='gaps') { console.log('No gaps at this resolution'); process.exit(0) }
  throw Error('No matching views')
}
const dir=process.env.OUT??join('scout',map,draft?'review':'',cmd)
mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),chromiumSandbox:true,
  args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try {
  const page=await browser.newPage({viewport:{width:640,height:360}})
  await page.addInitScript(()=>sessionStorage.setItem('rowing.testMaps','1'))
  page.on('pageerror',err=>console.error(err.message))
  const url=new URL(process.env.BASE??'http://127.0.0.1:5173/')
  if(draft) url.searchParams.set('draft',map)
  if(cmd==='overhead') {
    url.pathname='/tools/overhead.html'
    url.searchParams.set('map',map)
    if(process.env.CLEAN) url.searchParams.set('clean','1')
    if(process.env.BEFORE) url.searchParams.set('before','1')
    await page.setViewportSize({width:1160,height:930})
    await page.goto(url.href)
    await page.waitForSelector('body[data-ready]')
    if(process.env.CLEAN) { await page.uncheck('#gaps'); await page.uncheck('#trail') }
    const levels=await page.locator('#layers option').evaluateAll(opts=>opts.slice(1).map(o=>o.value))
    for(const z of args.flatMap(v=>v==='layers'?levels:[v])) {
      if(z==='all') await page.check('#all')
      else await page.evaluate(z=>{
        const input=document.querySelector('#z')
        input.value=z
        input.dispatchEvent(new Event('input'))
      },z)
      const path=join(dir,z+'.png')
      if(process.env.CLEAN) await page.locator('canvas').screenshot({path})
      else await page.screenshot({path,fullPage:true})
      console.log(path)
    }
  } else {
  url.searchParams.set('scout','1')
  if(route && !process.env.CLEAN) url.searchParams.set('buoys','1')
  if(route) url.searchParams.set('edge',shots[0].pose)
  const planPath=join('plans',map+'.json')
  url.hash=draft?.course.scene||(existsSync(planPath)&&JSON.parse(readFileSync(planPath)).scene)||'Quake/'+map
  await page.goto(url.href)
  page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))})
  await page.waitForFunction(()=>window.scout!==undefined)
  const sheet=await browser.newPage({viewport:{width:1080,height:960}})
  for(let i=0;i<shots.length;i++) {
    const s=shots[i]
    s.xyzYaw=await page.evaluate(async ({pose,fraction})=>{
      const value=window.scout(pose,fraction)
      for(let i=0;i<3;i++) await new Promise(requestAnimationFrame)
      return value
    },s)
    s.file=String(i).padStart(3,'0')+'.jpg'
    const data=await page.screenshot({type:'jpeg',quality:90,path:join(dir,s.file)})
    await sheet.evaluate(({label,image,reset})=>{
      if(reset) {
        document.body.replaceChildren()
        document.body.style='margin:0;background:#101823;color:white;display:grid;align-content:start;grid-template-columns:repeat(3,360px);font:13px monospace'
      }
      const card=document.createElement('div'),img=new Image(360,202)
      img.src=image
      card.append(img,document.createTextNode(label))
      card.style.height='240px'
      document.body.append(card)
      return img.decode().then(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    },{label:s.label+'  '+s.xyzYaw.join(' '),image:'data:image/jpeg;base64,'+data.toString('base64'),reset:i%12===0})
    if(i%12===11 || i===shots.length-1) {
      const path=join(dir,'sheet-'+Math.floor(i/12)+'.jpg')
      await sheet.screenshot({path,quality:90,clip:{x:0,y:0,width:1080,height:240*Math.ceil((i%12+1)/3)}})
      console.log(path)
    }
  }
  writeFileSync(join(dir,'shots.json'),JSON.stringify(shots,null,2))
  }
} finally { await browser.close() }
