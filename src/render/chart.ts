import { layerAt } from '../game/layers.mjs'
import type { Exploration } from '../game/exploration'
import type { Hull } from '../game/hull.mjs'
import type { Voyage } from '../game/course'
import type { Shoal } from '../game/freeDrive'
import { hull } from '../game/hull.mjs'
import { terrain } from './terrain'
import type { ReadonlyMat4 } from 'gl-matrix'

// One projection for the HUD, spawn preview and explicit spoiler view.
export async function loadChart(id:string,v?:Voyage,existing?:Hull,shoals?:Shoal[]) {
  if(id.startsWith('Quake/')) {
    const bytes=async (path:string)=>{
      const r=await fetch('/data/Quake/id1/'+path)
      if(!r.ok) throw Error('Missing map data')
      return r.arrayBuffer()
    }
    const world=existing??hull(new DataView(await bytes('maps/'+id.split('/')[1]+'.bsp')))
    const palette=new Uint8Array(await bytes('gfx/palette.lmp'))
    return chart(v,world,palette,[])
  }
  return chart(v,undefined,undefined,shoals??(id.startsWith('Canals/')?
    [-54,-137].map(z=>({x:0,z,rx:4,rz:10})):terrain(Number(new URLSearchParams(location.search).get('seed')??44)).shoals))
}

function chart(v:Voyage|undefined,world:Hull|undefined,palette:Uint8Array|undefined,shoals:Shoal[]) {
  const scale=v?.course.units??(world?32:100)
  const [left,bottom,,right,top]=world?.bounds??[-24*scale,-25*scale,0,200*scale,25*scale]
  const width=right-left,height=top-bottom
  const swap=height>width
  const k=Math.min(524/Math.max(width,height),326/Math.min(width,height))
  function xy(x:number,y:number):[number,number] {
    const a=(x-(left+right)/2)*k,b=(y-(bottom+top)/2)*k
    return swap?[280+b,180+a]:[280+a,180-b]
  }
  const base=document.createElement('canvas')
  base.width=1120
  base.height=720
  const ctx=base.getContext('2d')!
  ctx.scale(2,2)
  const ground=base.cloneNode() as HTMLCanvasElement
  const ink=ground.getContext('2d')!
  ink.scale(2,2)
  const step=Math.max(3,Math.ceil(.75/k))
  const radius=4*scale
  let painted=0,visited=-1
  let full=false
  const exposed=new Set<number>()
  // Sample only newly reached cells. A wall or a stacked deck blocks
  // discovery even when the two rooms overlap on the projection.
  function reveal(origin?:number[]) {
    const [x,y,z]=origin??[0,0,0]
    const loX=origin?Math.max(left,x-radius):left,hiX=origin?Math.min(right,x+radius):right
    const loY=origin?Math.max(bottom,y-radius):bottom,hiY=origin?Math.min(top,y+radius):top
    for(let i=Math.ceil(loX/step);i<=Math.floor(hiX/step);i++)
      for(let j=Math.ceil(loY/step);j<=Math.floor(hiY/step);j++){
        const a=i*step,b=j*step,key=(i+65536)*131072+j
        if(exposed.has(key) || origin && (a-x)**2+(b-y)**2>radius**2) continue
        if(world && palette) {
          const levels=world.surfaces(a,b).filter(s=>s.ceiling-s.floor>=48)
          const surface=layerAt(levels,origin?z:Infinity)
          if(!surface || origin && !world.visible(origin,[a,b,surface.floor+32])) continue
          const offset=(world.texel(surface)??0)*3
          ink.fillStyle='rgb('+[0,1,2].map(n=>Math.round(15+palette[offset+n]*1.65)).join(',')+')'
        } else {
          if(Math.abs(b)>20*scale) continue
          const island=shoals.some(s=>((a/scale+s.z)/s.rz)**2+((b/scale+s.x)/s.rx)**2<=1)
          const pier=v?.course.scene.startsWith('Canals/') && Math.abs(Math.abs(b/scale)-15)<1.5 && Math.abs(a/scale-11*Math.round(a/scale/11))<.5
          ink.fillStyle=pier||island?'#508077':'#225d7e'
        }
        const [u,w]=xy(a,b)
        ink.fillRect(u-step*k/2,w-step*k/2,step*k+.5,step*k+.5)
        exposed.add(key)
      }
  }
  function background(exploration?:Exploration) {
    const count=exploration?.points.length??0
    if(visited===(v?.visited.size??0) && count===painted && full===!exploration) return
    if(full!==!exploration) {
      full=!exploration
      ink.clearRect(0,0,560,360)
      exposed.clear()
      painted=0
      if(full) reveal()
    }
    if(exploration) while(painted<count) {
      const [x,y,z]=exploration.points[painted++]
      reveal([-z*scale,-x*scale,y*scale])
    }
    visited=v?.visited.size??0
    ctx.clearRect(0,0,560,360)
    ctx.drawImage(ground,0,0,560,360)
    ctx.lineJoin=ctx.lineCap='round'
    if(v) for(const [key,t] of v.tracks) {
      if(v.course.turns&&!v.course.paths?.[key]) continue
      const [a,b]=key.split('>')
      ctx.beginPath()
      for(const [x,,z] of t.points) ctx.lineTo(...xy(-z*scale,-x*scale))
      ctx.strokeStyle='#071624dd'
      ctx.lineWidth=7
      ctx.stroke()
      ctx.strokeStyle=v.explored(a,b)?'#7affdf':'#ffca77'
      ctx.lineWidth=3.5
      ctx.stroke()
    }
  }
  return function draw(canvas:HTMLCanvasElement,pose?:ReadonlyMat4,exploration?:Exploration,spawn?:string) {
    background(exploration)
    const c=canvas.getContext('2d')!
    c.clearRect(0,0,canvas.width,canvas.height)
    c.drawImage(base,0,0,canvas.width,canvas.height)
    if(v && spawn) for(const id of v.course.spawns??[]){
      const [u,w]=v.course.nodes[id]
      const [x,y]=xy(w*scale,-u*scale)
      c.fillStyle=spawn===id?'#ffbc74':'#effffc'
      c.strokeStyle='#102435'
      c.lineWidth=3
      c.beginPath()
      c.arc(x*canvas.width/560,y*canvas.height/360,(spawn===id?11:7)*canvas.width/560,0,Math.PI*2)
      c.fill()
      c.stroke()
    }
    if(!pose) return
    const [x,y]=xy(-pose[14],-pose[12])
    c.save()
    c.scale(canvas.width/560,canvas.height/360)
    c.translate(x,y)
    c.rotate(Math.atan2(pose[8],pose[10])*-1+(swap?Math.PI/2:0))
    c.beginPath()
    c.moveTo(15,0);c.lineTo(-10,-9);c.lineTo(-6,0);c.lineTo(-10,9);c.closePath()
    c.lineWidth=5
    c.strokeStyle='#061726'
    c.stroke()
    c.fillStyle='#fff'
    c.fill()
    c.restore()
  }
}
