// Set QUEST_CDP to a forwarded Quest browser debugging URL to exercise
// the actual GPU. All test frames stay in a separate offscreen canvas.
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const remote=process.env.QUEST_CDP
const browser=remote?await chromium.connectOverCDP(remote):await chromium.launch({
  executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
  args:['--enable-unsafe-swiftshader'],
})
try {
  const page=remote?browser.contexts().flatMap(c=>c.pages()).find(p=>p.url().startsWith('https://azrael.lan:8443/')):await browser.newPage()
  assert.ok(page,'Open Stillwater in the Quest browser')
  if(!remote)await page.goto(process.env.BASE??'http://127.0.0.1:5173/')
  const result=await page.evaluate(async()=>{
    const {EyeCheck}=await import('/src/xr/eyeCheck.ts')
    const canvas=document.createElement('canvas')
    canvas.width=128
    canvas.height=64
    const gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true})
    const probe=new EyeCheck(gl)
    const layer={framebuffer:null,getViewport:({eye})=>({x:eye==='left'?0:64,y:0,width:64,height:64})}
    const views=[{eye:'right'},{eye:'left'}]
    gl.enable(gl.SCISSOR_TEST)
    for(let frame=1;frame<=14;frame++){
      gl.scissor(0,0,128,64)
      gl.clearBufferfv(gl.COLOR,0,[.1,.2,.4,1])
      if(frame===2 || frame===4 || frame===6){
        gl.scissor(frame===4?64:0,0,frame===6?128:64,64)
        gl.clearBufferfv(gl.COLOR,0,[0,0,0,1])
      }
      probe.sample(layer,views,'test','injected')
      gl.finish()
      await new Promise(resolve=>setTimeout(resolve,10))
    }
    probe.destroy()
    return {left:probe.left,right:probe.right,both:probe.both,last:probe.last?.frame,
      checked:probe.checked,missed:probe.missed,scissor:gl.isEnabled(gl.SCISSOR_TEST),error:gl.getError()}
  })
  console.log(result)
  assert.deepEqual(result,{left:1,right:1,both:1,last:6,checked:9,missed:0,scissor:true,error:0})
} finally {await browser.close()}
