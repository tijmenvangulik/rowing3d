import { sitePath } from '../paths'
import type { GameChoice } from '../maps'
import type { Course } from '../game/course'

// Match the atlas colours. Measure each physical path once, even on two-way rides.
const colours:Record<string,string>={
  Aurora:'#81f0e0',Sunspire:'#ffd88c',CoralBay:'#ffa699',Copper:'#ffad77',
  Lanterns:'#ffafce',Crownmere:'#c0e48e',Meridian:'#95cfff',Monsoon:'#f9bf65'
}
export function routeCard(course:Course) {
  const map=course.map??course.scene.split('/')[1]
  const photo=course.portals && !course.map ? undefined : sitePath('thumbnails/'+map+'.jpg')
  const colour=colours[map]??'#81f0e0'
  const paths=Object.values(course.paths??{})
  let metres=0,left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(const path of paths) for(const [i,[x,y,z]] of path.entries()) {
    left=Math.min(left,x)
    right=Math.max(right,x)
    top=Math.min(top,z)
    bottom=Math.max(bottom,z)
    if(i) {
      const [a,b,c]=path[i-1]
      metres+=Math.hypot(x-a,y-b,z-c)
    }
  }
  const distance=metres>=1000?(metres/1000).toFixed(2)+' km':Math.round(metres)+' m'
  function draw(ctx:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,choice?:string) {
    if(!paths.length) return
    const k=.89*Math.min(w/(right-left||1),h/(bottom-top||1))
    ctx.save()
    ctx.translate(x+w/2-(right+left)*k/2,y+h/2-(bottom+top)*k/2)
    ctx.beginPath()
    for(const path of paths) {
      ctx.moveTo(path[0][0]*k,path[0][2]*k)
      for(const [u,,v] of path) ctx.lineTo(u*k,v*k)
    }
    ctx.lineJoin=ctx.lineCap='round'
    ctx.strokeStyle=colour
    ctx.lineWidth=Math.max(1.6,h/47)
    ctx.stroke()
    const [from,to]=choice?.split('>')??[course.start]
    if(to) {
      const leg=course.paths?.[choice!]??course.paths?.[to+'>'+from]
      if(leg) {
        ctx.beginPath()
        for(const [x,,z] of leg) ctx.lineTo(x*k,z*k)
        ctx.lineWidth=h*.04
        ctx.strokeStyle='#fff'
        ctx.stroke()
      }
    }
    const [u,v]=course.nodes[from]
    ctx.fillStyle=choice?'#ff814f':'#fff'
    ctx.strokeStyle='#102437'
    ctx.beginPath()
    ctx.arc(u*k,-v*k,h*(choice ? .06 : .041),0,2*Math.PI)
    ctx.stroke()
    ctx.fill()
    ctx.restore()
  }
  return {distance,colour,photo,draw}
}

export const setCover=(game:GameChoice)=>game.scenes.find(s=>s.course.map)??game.scenes[0]
export const mapCount=(game:GameChoice)=>game.scenes.length+(game.scenes.length===1?' map':' maps')
