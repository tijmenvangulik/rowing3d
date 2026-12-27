import {ports} from '../src/game/hyrule.ts'
import {survey} from './hyrule-terrain.mjs'

const el=id=>document.getElementById(id)
const map=el('map'),ctx=map.getContext('2d'),base=document.createElement('canvas')
const scene=el('scene'),route=el('route'),game=el('game'),position=el('position')
const ceiling=el('ceiling'),lines=el('lines')
const name=id=>ports[id]?.[0]??id
for(const id in ports) scene.add(new Option(name(id),id))
scene.value=Object.hasOwn(ports,location.hash.slice(1))?location.hash.slice(1):'spot00'
function openScene(id,edge) {
  const url=new URL(location.pathname,location.href)
  url.hash=id
  if(edge) url.searchParams.set('edge',edge)
  location.assign(url)
}
scene.onchange=()=>openScene(scene.value)
window.onhashchange=()=>location.reload()
game.src='/?scout=review&scene='+scene.value+'#oot3d/'+scene.value
const deadline=performance.now()+90000
while(!game.contentWindow.reviewPilot) {
  if(performance.now()>deadline) {
    el('status').textContent='Scene unavailable. Check Vite and reload.'
    throw Error('Scout failed to load')
  }
  await new Promise(resolve=>setTimeout(resolve,100))
}
const win=game.contentWindow,pilot=win.reviewPilot,v=pilot.voyage,units=v.course.units
const terrain=survey(win.main.viewer.scene.roomRenderers,units)
const points=v.trails.flatMap(t=>t.track.points)
const bounds=i=>[Math.min(...points.map(p=>p[i]))-2,Math.max(...points.map(p=>p[i]))+2]
const [x0,x1]=bounds(0),[z0,z1]=bounds(2),[low,high]=bounds(1)
ceiling.min=Math.floor(low)
ceiling.max=Math.ceil(high)
ceiling.value=ceiling.max
let scale,left,top,third=false,playing=false,last,arrows=[],geometry=[]
const screen=([x,,z])=>[x*scale+left,z*scale+top]
const colors={approach:'#ffffff',exit:'#76dcff',local:'#ffc586',allowed:'#69dfc9',seat:'#ff6656'}
const tint=key=>{const n=parseInt(colors[key].slice(1),16);return {r:(n>>16)/255,g:(n>>8&255)/255,b:(n&255)/255,a:1}}
const portal=id=>v.course.portals[id]
const trailColor=t=>t.key===route.value||t.key===v.to+'>'+v.from?'approach':portal(t.to)?'exit':'local'
function fit() {
  map.width=base.width=map.clientWidth*2
  map.height=base.height=map.clientHeight*2
  scale=.94*Math.min(map.width/(x1-x0),map.height/(z1-z0))
  left=(map.width-scale*(x1+x0))/2
  top=(map.height-scale*(z1+z0))/2
  paint()
}
function paint() {
  el('height').textContent=(+ceiling.value).toFixed(1)+' m'
  terrain(base.getContext('2d'),scale,left,top,+ceiling.value)
  show()
}
function pointer(track,d,size) {
  const [x,y,z]=track.at(d),a=track.at(d-.3),b=track.at(d+.3)
  const angle=Math.atan2(b[2]-a[2],b[0]-a[0]),u=Math.cos(angle)*size,w=Math.sin(angle)*size
  return [[x+u,y,z+w],[x-u*.75-w*.85,y,z-w*.75+u*.85],[x-u*.75+w*.85,y,z-w*.75-u*.85]]
}
const world=([x,y,z],lift=0)=>[x*units,(y-.82+lift)*units,z*units]
// Cache joined ribbons along the exact sampled tracks. Keep depth testing
// so a fence, wall or rise hides the line where it obstructs the rider.
function ribbons() {
  geometry=[]
  for(const trail of v.trails) {
    const {points:p}=trail.track,key=trailColor(trail),color=tint(key)
    const width=key==='approach' ? .095 : .055
    let previous
    for(let i=0;i<p.length;i++) {
      const a=p[i-1]??p[i],b=p[i+1]??p[i]
      const angle=Math.atan2(b[2]-a[2],b[0]-a[0])
      const [x,y,z]=p[i]
      const pair=[-width,width].map(w=>world([x+w*Math.sin(angle),y,z-w*Math.cos(angle)]))
      if(previous) geometry.push([previous[0],previous[1],pair[0],color],[pair[0],previous[1],pair[1],color])
      previous=pair
    }
  }
}
pilot.review=draw=>{
  const options={flags:0}
  for(const [a,b,c,color] of geometry) draw.drawTriSolidP(a,b,c,color,options)
  function marker(track,d,key) {
    const [a,b,c]=pointer(track,d,.45).map(p=>world(p,.12))
    draw.drawTriSolidP(a,b,c,tint(key),options)
    draw.drawTriSolidP(a,c,b,tint(key),options)
  }
  for(const t of arrows) marker(t,Math.min(2,t.length*.5),'allowed')
  if(third) marker(v.track,v.progress,'seat')
}
function show() {
  if(!map.width) return
  // Portal endpoints have a synthetic return track. At exact equality
  // its tangent cancels the approach, although the rider crosses earlier.
  const progress=v.progress
  if(portal(v.to)) v.progress=Math.min(progress,v.track.length-.001)
  const m=v.matrix()
  v.progress=progress
  const eye=[-m[14],-m[12],m[13]]
  let camera=eye,pitch=0
  if(third) {
    // Move the camera inside the same corridor as the rider. Allow a
    // little extra clearance for the near plane and for tunnel ceilings.
    for(let back=3.6;back>.3;back-=.2) {
      const at=d=>[eye[0]-d*m[10]*units,eye[1]-d*m[8]*units,eye[2]+d*.52*units]
      if(!win.reviewTerrain.line(eye,at(back+.25))) continue
      camera=at(back)
      pitch=-Math.atan2(back*.52+.72,back+1)*180/Math.PI
      break
    }
  }
  win.scout([...camera.map(x=>x*32/units),Math.atan2(m[8],m[10])*180/Math.PI,pitch])
  el('distance').textContent=v.progress.toFixed(1)+' / '+v.track.length.toFixed(1)+' m'
  ctx.clearRect(0,0,map.width,map.height)
  ctx.drawImage(base,0,0)
  pilot.trails=lines.checked
  if(!lines.checked) return
  ctx.lineJoin=ctx.lineCap='round'
  function stroke(path,color,width,fill=false) {
    ctx.beginPath()
    for(const p of path) ctx.lineTo(...screen(p))
    if(fill) ctx.closePath()
    ctx.lineWidth=width+5
    ctx.strokeStyle='#051a29'
    ctx.stroke()
    ctx.strokeStyle=ctx.fillStyle=colors[color]
    ctx.lineWidth=width
    if(fill) ctx.fill()
    else ctx.stroke()
  }
  for(const t of v.trails) if(trailColor(t)!=='approach') stroke(t.track.points,trailColor(t),4)
  stroke(v.track.points,'approach',6)
  for(const t of arrows) {
    const d=Math.min(t.length*.72,Math.max(3,50/scale))
    stroke(Array.from({length:20},(_,i)=>t.at(d*i/19)),'allowed',7)
    stroke(pointer(t,d,16/scale),'allowed',1,true)
  }
  stroke(pointer(v.track,v.progress,17/scale),'seat',1,true)
}
function pause() { playing=false;el('play').textContent='Play' }
function select(key,fraction=0) {
  pause()
  route.value=key
  const url=new URL(location.href)
  url.searchParams.set('edge',key)
  history.replaceState(null,'',url)
  v.place(key,fraction)
  const canReverse=v.tracks.has(v.to+'>'+v.from)
  el('reverse').disabled=!canReverse
  el('reverse').textContent=canReverse?'⇄ Reverse':'One way'
  position.value=fraction
  const exits=el('exits')
  exits.replaceChildren()
  el('next').textContent=portal(v.to)?'Cross to '+name(v.to):'At '+name(v.to)
  arrows=[]
  if(!portal(v.to)) for(const [i,to] of v.exits.entries()) {
    const dest=v.to+'>'+to
    const dir=v.exits.length===1?'Continue':i===0?'Left':i===v.exits.length-1?'Right':'Centre'
    const button=document.createElement('button')
    button.textContent=dir+' · '+name(to)
    button.onclick=()=>select(dest)
    exits.append(button)
    arrows.push(v.tracks.get(dest))
  }
  if(portal(v.to)) {
    const link=document.createElement('button')
    link.textContent='Open '+name(v.to)
    link.onclick=()=>openScene(v.to,scene.value)
    exits.append(link)
  }
  const incoming=document.createElement('select')
  incoming.ariaLabel='Arrive from'
  for(const k of v.tracks.keys()) if(k.endsWith('>'+v.to)) incoming.add(new Option('From '+name(k.split('>')[0]),k))
  incoming.value=key
  incoming.onchange=()=>atCrossing(incoming.value)
  exits.prepend(incoming)
  ribbons()
  show()
}
function atCrossing(key) {select(key,Math.max(.1,1-4/v.tracks.get(key).length))}
for(const k of v.tracks.keys()) route.add(new Option(k.split('>').map(name).join(' → '),k))
route.onchange=()=>select(route.value)
el('junction').onclick=()=>atCrossing(route.value)
el('reverse').onclick=()=>select(v.to+'>'+v.from,1-v.progress/v.track.length)
el('fit').onclick=fit
ceiling.oninput=paint
lines.onchange=show
for(const id of ['seat','chase']) el(id).onclick=()=>{
  third=id==='chase'
  el('seat').ariaPressed=String(!third)
  el('chase').ariaPressed=String(third)
  show()
}
position.oninput=()=>{pause();v.progress=position.value*v.track.length;show()}
function tick(now) {
  if(!playing) return
  v.progress=Math.min(v.track.length,v.progress+Math.min(250,now-last)*.003)
  last=now
  position.value=v.progress/v.track.length
  show()
  if(v.progress===v.track.length) pause()
  else requestAnimationFrame(tick)
}
el('play').onclick=()=>{
  if(playing) return pause()
  if(v.progress===v.track.length) v.progress=0
  playing=true
  last=performance.now()
  el('play').textContent='Pause'
  requestAnimationFrame(tick)
}
map.onwheel=e=>{
  e.preventDefault()
  const s=Math.exp(Math.sign(-e.deltaY)*.22)
  if(scale*s<1||scale*s>800) return
  left=left*s+2*e.offsetX*(1-s)
  top=top*s+2*e.offsetY*(1-s)
  scale*=s
  paint()
}
let drag
map.onpointerdown=e=>{map.setPointerCapture(e.pointerId);drag={x:e.offsetX,y:e.offsetY,left,top}}
map.onpointermove=e=>{
  if(!drag) return
  left=drag.left+2*(e.offsetX-drag.x)
  top=drag.top+2*(e.offsetY-drag.y)
  paint()
}
map.onpointercancel=()=>drag=null
map.onpointerup=e=>{
  const click=drag&&Math.hypot(left-drag.left,top-drag.top)<8
  drag=null
  if(!click) return
  let best=40,hit
  for(const {key,track} of v.trails) for(let i=1;i<track.points.length;i++) {
    const [x,y]=screen(track.points[i-1]),[u,w]=screen(track.points[i])
    const dx=u-x,dy=w-y,a=2*e.offsetX-x,b=2*e.offsetY-y
    const f=Math.max(0,Math.min(1,(a*dx+b*dy)/(dx*dx+dy*dy||1)))
    const distance=Math.hypot(a-f*dx,b-f*dy)
    if(distance<best) {
      best=distance
      hit=[key,(track.lengths[i-1]*(1-f)+track.lengths[i]*f)/track.length]
    }
  }
  if(hit) select(...hit)
}
const requested=new URLSearchParams(location.search).get('edge')
const arrival=[...v.tracks.keys()].find(k=>k.startsWith(requested+'>'))
select(v.tracks.has(requested)?requested:arrival??v.from+'>'+v.to)
new ResizeObserver(fit).observe(map)
fit()
el('status').textContent=v.tracks.size+' approaches'
