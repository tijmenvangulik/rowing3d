import { regions } from '../game/regions'
import { auroraScene, elevation } from '../game/aurora'
import { coralScene, land, streetLevel } from '../game/coral'
import { boundary, height as islandLevel, sunspireScene } from '../game/sunspire'
import type { lakeTerrain } from '../game/sceneSurvey'
import { layerAt } from '../game/layers.mjs'
import type { Exploration } from '../game/exploration'
import type { Hull } from '../game/hull.mjs'
import type { Voyage } from '../game/course'
import { tests } from '../catalog'
import type { ReadonlyMat4 } from 'gl-matrix'

// One projection for the HUD, spawn preview and explicit spoiler view.
export async function loadChart(id:string,v?:Voyage,existing?:Hull,live?:ReturnType<typeof lakeTerrain>) {
  const bsp=await tests?.bspChart(id,existing)
  if(bsp) return chart(v,bsp.world,bsp.palette)
  return chart(v,undefined,undefined,live)
}

function chart(v:Voyage|undefined,world:Hull|undefined,palette:Uint8Array|undefined,live?:ReturnType<typeof lakeTerrain>,fullScene=false) {
  const island=live??tests?.terrain(v?.course)
  const scale=v?.course.map?32:v?.course.units??(world?32:100)
  const region=regions.find(r=>r.course.scene===v?.course.scene)
  const fjord=v?.course.scene===auroraScene
  const city=v?.course.scene===coralScene
  const sun=v?.course.scene===sunspireScene
  // Hyrule rooms can include distant scenery and disconnected interiors.
  // Frame the playable network, keeping the survey for terrain discovery.
  let routeBounds:number[]|undefined
  if(v?.course.portals && !fullScene && !world && (!island || v.course.scene.startsWith('oot3d/'))) {
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
    for(const {track} of v.trails) for(const [x,,z] of track.points) {
      x0=Math.min(x0,-z);x1=Math.max(x1,-z)
      y0=Math.min(y0,-x);y1=Math.max(y1,-x)
    }
    routeBounds=[x0-2,y0-2,0,x1+2,y1+2].map(n=>n*scale)
  }
  const [left,bottom,,right,top]=world?.bounds??routeBounds??island?.bounds??(sun||city||fjord||region?[-boundary*scale,-boundary*scale,0,boundary*scale,boundary*scale]:[-24*scale,-25*scale,0,200*scale,25*scale])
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
  // The chart is copied into the CPU dashboard. Keep its source canvases
  // on the same path so the copy doesn't wait for GPU readback.
  const ctx=base.getContext('2d',{willReadFrequently:true})!
  ctx.scale(2,2)
  const ground=base.cloneNode() as HTMLCanvasElement
  const ink=ground.getContext('2d',{willReadFrequently:true})!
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
        } else if(island) {
          ink.fillStyle=island.surfaces(a,b).some(s=>live?s.ceiling-s.floor>90:s.texture===1)?'#508077':'#225d7e'
        } else if(region) {
          const h=region.elevation(-b/scale,-a/scale)
          const color=region.colors[h>8?2:h>0?1:0]
          ink.fillStyle='#'+color.toString(16).padStart(6,'0')
        } else if(fjord) {
          const h=elevation(-b/scale,-a/scale)
          ink.fillStyle=h>25?'#c6ddf2':h>0?'#53768e':'#163858'
        } else if(city) {
          const x=-b/scale,z=-a/scale
          ink.fillStyle=streetLevel(x,z)?'#806587':land(x,z)?'#b98485':'#225d7e'
        } else if(sun) {
          ink.fillStyle=islandLevel(-b/scale,-a/scale)>0?'#508077':'#225d7e'
        } else continue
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
    if(v) for(const {from:a,to:b,track:t} of v.trails) {
      ctx.beginPath()
      for(const [x,,z] of t.points) ctx.lineTo(...xy(-z*scale,-x*scale))
      ctx.strokeStyle='#071624dd'
      ctx.lineWidth=7
      ctx.stroke()
      ctx.strokeStyle=v.course.portals?.[b]?'#98e8ff':v.explored(a,b)?'#7affdf':'#ffca77'
      ctx.lineWidth=3.5
      ctx.stroke()
    }
    if(v?.course.portals) for(const id in v.course.portals) {
      const [east,north]=v.course.nodes[id]
      ctx.beginPath()
      ctx.arc(...xy(north*scale,-east*scale),6,0,Math.PI*2)
      ctx.fillStyle='#071624'
      ctx.fill()
      ctx.strokeStyle='#98e8ff'
      ctx.lineWidth=2
      ctx.stroke()
    }
  }
  let overview:typeof draw|undefined
  return draw
  function draw(canvas:HTMLCanvasElement,pose?:ReadonlyMat4,exploration?:Exploration,spawn?:string,ahead?:number[],guided=false):void {
    // Free drive can leave the network. Keep the rider on the map there too.
    if(routeBounds && island && pose && (-pose[14]<left || -pose[14]>right || -pose[12]<bottom || -pose[12]>top)) {
      overview??=chart(v,world,palette,live,true)
      return overview(canvas,pose,exploration,spawn,ahead,guided)
    }
    background(exploration)
    const c=canvas.getContext('2d',{willReadFrequently:true})!
    c.clearRect(0,0,canvas.width,canvas.height)
    if(ahead && pose && v) {
      drawElevation(c,ahead,v.track.grade(v.progress))
      c.save()
      c.translate(49,0)
      c.scale(.825,.825)
    }
    c.drawImage(base,0,0,canvas.width,canvas.height)
    if(v && spawn) for(const id of v.starts){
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
    const ratio=scale/(v?.course.units??scale)
    const [x,y]=xy(-pose[14]*ratio,-pose[12]*ratio)
    c.save()
    c.scale(canvas.width/560,canvas.height/360)
    if(guided && v?.course.scene.startsWith('oot3d/') && v.fork) {
      const next=v.tracks.get(v.to+'>'+v.exits[v.choice.selected])!
      c.beginPath()
      for(const [u,,w] of next.points) c.lineTo(...xy(-w*scale,-u*scale))
      c.strokeStyle='#fff'
      c.lineWidth=5
      c.stroke()
    }
    c.translate(x,y)
    c.rotate(Math.atan2(pose[8],pose[10])*-1+(swap?Math.PI/2:0))
    c.beginPath()
    c.moveTo(15,0);c.lineTo(-10,-9);c.lineTo(-6,0);c.lineTo(-10,9);c.closePath()
    c.lineWidth=5
    c.strokeStyle='#061726'
    c.stroke()
    c.fillStyle=spawn?'#ffbc74':'#fff'
    c.fill()
    c.restore()
    if(ahead && v) c.restore()
  }
}

// Reserve the bottom of the live radar for the next 150 m. Keep enough
// vertical range that a nearly level reach still looks level.
function drawElevation(c:CanvasRenderingContext2D,heights:number[],grade:number) {
  const low=Math.min(...heights),high=Math.max(...heights)
  const mid=(low+high)/2,scale=40/Math.max(12,high-low)
  const y=(h:number)=>329-(h-mid)*scale
  c.save()
  c.fillStyle='#081d29ed'
  c.fillRect(0,299,560,61)
  c.font='bold 28px system-ui'
  c.textAlign='center'
  const percent=Math.round(100*grade)
  c.fillStyle=percent>0?'#ffca77':'#7affdf'
  c.fillText((percent>0?'+':'')+percent+'%',55,339,98)
  c.fillStyle='#fff7df'
  c.fillText((heights.length-1)*5+' m',505,339,99)
  c.beginPath()
  heights.forEach((h,i)=>c.lineTo(120+320*i/Math.max(1,heights.length-1),y(h)))
  c.strokeStyle='#7affdf'
  c.lineWidth=5
  c.lineJoin='round'
  c.stroke()
  c.beginPath()
  c.arc(120,y(heights[0]),7,0,Math.PI*2)
  c.fill()
  c.restore()
}
