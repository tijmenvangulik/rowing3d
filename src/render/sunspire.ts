import { finishLandscape } from './landmarks'
import type { Point } from '../game/course'
import type { DriveSurface } from '../game/freeDrive'
import { junctionNormal, sunspireDrive, sunspire, covered, height, roadWidth, closest, boundary, keys } from '../game/sunspire'

const {sin,cos,PI}=Math
const cream=0xfff1cf,red=0xe75235,teal=0x136581,leaf=0x57b741,rock=0x826977,sand=0xffdc91
const roofs=[red,teal,0xf59b24,0x29a59d]

// Static, flat-shaded triangles. All geometry is in metres.
export function sunspireMesh() {
  const data:number[]=[]
  const obstacles=new Map<number,{x:number,z:number,r:number,base:number,top:number}[]>()
  const bucket=(x:number,z:number)=>Math.floor(x/12)*1000+Math.floor(z/12)
  const drive:DriveSurface=(pose,u,v)=>{
    const level=sunspireDrive(pose,u,v)
    if(level===undefined)return
    const x=u/100,z=v/100,y=level/100
    for(const o of obstacles.get(bucket(x,z))??[]) {
      if(y+.4>o.base && y-1<o.top && (x-o.x)**2+(z-o.z)**2<o.r**2)return
    }
    return level
  }
  let seed=183
  function rand() { seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296 }
  function tri(a:Point,b:Point,c:Point,color:number,light=1) {
    const r=(color>>16)*light/255,g=((color>>8)&255)*light/255,blue=(color&255)*light/255
    for(const [x,y,z] of [a,b,c]) data.push(x,Math.max(0,y),z,r,g,blue)
  }
  function quad(a:Point,b:Point,c:Point,d:Point,color:number,light=1) {
    tri(a,b,c,color,light)
    tri(a,c,d,color,light)
  }
  function lathe([x,y,z]:Point,r:number,n:number,...rings:[number,number,number][]) {
    // Index trunks, buildings and towers alongside their visual geometry.
    const top=y+rings[rings.length-1][0]
    if(top>y+.5) {
      const o={x,z,base:y,top,r:r+.45}
      for(let i=Math.floor((x-o.r)/12);i<=Math.floor((x+o.r)/12);i++)
        for(let j=Math.floor((z-o.r)/12);j<=Math.floor((z+o.r)/12);j++){
          const key=i*1000+j
          if(!obstacles.has(key))obstacles.set(key,[])
          obstacles.get(key)!.push(o)
        }
    }
    const ring=(h:number,w:number):Point[]=>Array.from({length:n},(_,j)=>{
      const a=(2*j+1)*PI/n
      return [x+w*cos(a),y+h,z+w*sin(a)]
    })
    let prev=ring(0,r)
    for(const [h,w,color] of rings) {
      const next=ring(h,w)
      for(let j=0;j<n;j++) {
        const k=(j+1)%n,l=.83+.19*cos((j+1)*2*PI/n+1)
        tri(prev[j],prev[k],next[j],color,l)
        if(w) tri(next[j],prev[k],next[k],color,l)
      }
      prev=next
    }
  }
  // A centre sample cannot support the downhill rim of a wide building.
  // Carry its plinth down to sea level, preserving the roof and blade heights.
  function foundation([x,y,z]:Point,r:number,n:number,color:number){
    if(y>0)lathe([x,0,z],r,n,[y,r,color])
  }
  function palm(p:Point,h:number) {
    lathe([p[0],p[1]-1,p[2]],.28,5,[h+1,.15,0xac7140])
    const [x,y,z]=p
    for(let j=0;j<8;j++) {
      const a=j*PI/4+h
      const tip=(r:number,w:number,b:number):Point=>[x+cos(a)*r+sin(a)*w,y+h+b,z+sin(a)*r-cos(a)*w]
      const m=tip(1.6,0,1)
      for(const s of [-1,1]) {
        const edge=tip(1.9,s*.58,.58)
        tri(tip(0,0,0),edge,m,leaf,.8+s*.2)
        tri(edge,m,tip(3.4,0,-.5+rand()),0x88cd38,.93+s*.11)
      }
    }
  }
  function villa(p:Point,h:number,j:number) {
    const color=roofs[j%4]
    foundation(p,4.7,4,0xb57659)
    lathe(p,4.7,4,[h*.55,4.7,cream],[h*.8,4.7,0x295b77],[h,4.7,cream],
      [h,5.7,color],[h+2.7,0,color])
    const [x,y,z]=p
    for(const side of [-1,1]) {
      const post=0xfbe7b5
      const facade=(w:number,v:number):Point=>[x+w,y+v,z+side*3.35]
      quad(facade(-.85,0),facade(.85,0),facade(.85,4.4),facade(-.85,4.4),teal)
      quad(facade(-2.5,4.6),facade(2.5,4.6),[x+2.5,y+4,z+side*4.6],[x-2.5,y+4,z+side*4.6],color)
      lathe([x+side*3.34,y+h*.53,z],.17,4,[h*.3,.17,post])
      lathe([x,y+h*.53,z+side*3.34],.17,4,[h*.3,.17,post])
    }
  }
  function beacon(p:Point,h:number) {
    lathe(p,4,10,[h*.4,3,cream],[h*.63,2.7,red],[h,2,cream],
      [h+.3,3.2,teal],[h+.6,1.8,teal],[h+3,1.8,0xffcb42],[h+3,2.6,red],[h+5,0,red])
  }
  // Clip the shoreline at sea level so underwater faces never hide the sea.
  function ground(a:Point,b:Point,c:Point) {
    const top=Math.max(a[1],b[1],c[1]),base=Math.min(a[1],b[1],c[1])
    if(top<=0)return
    const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3
    const near=closest(x,z)
    if(near.inside && near.distance<9 && base<near.level+9)return
    const steep=top-base
    const color=top<2.4?sand:steep>5?rock:top>81?0xc78c65:top>35?0x579c58:
      z>60?0x97c54c:0x65b645
    const light=Math.max(.6,Math.min(1.1,.92+.023*(a[1]-c[1])+.05*rand()))
    if(base>=0)return tri(a,b,c,color,light)
    const clipped:Point[]=[]
    for(const [p,q] of [[a,b],[b,c],[c,a]]) {
      if(p[1]>0)clipped.push(p)
      if((p[1]>0)!==(q[1]>0)){
        const f=p[1]/(p[1]-q[1])
        clipped.push([p[0]+f*(q[0]-p[0]),0,p[2]+f*(q[2]-p[2])])
      }
    }
    for(let i=2;i<clipped.length;i++)tri(clipped[0],clipped[i-1],clipped[i],sand,light)
  }
  const land=(x:number,z:number):Point=>[x,height(x,z),z]
  for(let x=-boundary;x<boundary;x+=6)for(let z=-boundary;z<boundary;z+=6){
    const a=land(x,z),b=land(x+6,z),c=land(x,z+6),d=land(x+6,z+6)
    ground(a,b,c)
    ground(d,c,b)
  }
  // Split the deck down a shared seam until neighbouring branches part.
  // The first and last cross sections use the exact junction tangent.
  const seams=new Map<Point,Map<number,Point>>()
  for(const sign of [1,-1]){
    const branches=new Map<string,Point[][]>()
    for(const [key,path] of Object.entries(sunspire.paths!)){
      const node=key.split('>')[sign===1?0:1]
      if(!branches.has(node))branches.set(node,[])
      branches.get(node)!.push(sign===1?path:path.slice().reverse())
    }
    for(const [node,group] of branches){
      if(group.length<2)continue
      const [x,,z]=group[0][0]
      const [dx,dz]=junctionNormal(node)
      const lateral=(p:Point[])=>dx*(p[3][0]-x)+dz*(p[3][2]-z)
      group.sort((a,b)=>lateral(a)-lateral(b))
      for(let j=1;j<group.length;j++){
        const a=group[j-1],b=group[j]
        for(let i=0;i<Math.min(a.length,b.length)/2;i++){
          const u=a[i],v=b[i]
          if(Math.hypot(u[0]-v[0],u[2]-v[2])>=roadWidth(i,a.length)+roadWidth(i,b.length))break
          const mid:Point=[(u[0]+v[0])/2,(u[1]+v[1])/2-1.05,(u[2]+v[2])/2]
          for(const [point,side] of [[u,1],[v,-1]] as const){
            if(!seams.has(point))seams.set(point,new Map())
            seams.get(point)!.set(side,mid)
          }
        }
      }
    }
  }
  for(const [key,path] of Object.entries(sunspire.paths!)) {
    const [from,to]=key.split('>')
    const town=/Town|Quay|Clocktower|Market|Library|Arcade|Locks/.test(key)
    const span=/Aqueduct|Viaduct/.test(key)
    const road=town?0xf3c480:span?0xd79c67:0xdba265
    const water=/Underground|Crystal|Spring/.test(key)
    function across(i:number) {
      const [x,y,z]=path[i],a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)]
      const dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz)
      const taper=roadWidth(i,path.length)/5
      const [nx,nz]=i===0?junctionNormal(from):i===path.length-1?junctionNormal(to):[dz/d,-dx/d]
      return (w:number,h:number):Point=>[x+w*taper*nx,y-1.05+h,z+w*taper*nz]
    }
    // Keep the water visible through the break in the falls. The lip feeds
    // two stepped curtains on either side of the underground river.
    if(key==='Waterfall>Underground River') {
      const lip=across(9)
      for(const side of [-1,1]) {
        const bank=(w:number,y:number,k:number):Point=>{
          const p=lip(side*w,y)
          const shift=(15-y)*.17+k
          return [p[0]-shift,p[1],p[2]-shift*.46]
        }
        for(let j=0;j<12;j++){
          const w=6.8+j*.64,h=17+sin(j*2)*.32
          const color=j%3===0?0x87ebff:0x41bfed
          quad(bank(w,h,0),bank(w+.68,h,0),bank(w+.68,0,0),bank(w,0,0),color)
          quad(bank(w,h,-6),bank(w+.68,h,-6),bank(w+.68,h,0),bank(w,h,0),0xb3ecff)
          lathe(bank(w,0,.5),.78,5,[.85+.48*sin(j*7),.6,0xd6f8ff],[1.5,0,0xffffff])
        }
      }
    }
    if(key==='Arcade>Library') {
      // Three sandstone arches frame the climb to the library.
      for(const i of [4,9,14]){
        const p=across(i)
        for(const s of [-1,1]){
          lathe(p(6.7*s,-4),1,6,[4.6,1.1,teal],[4.8,.68,cream],[9,.68,cream],[9.4,1,red])
        }
        for(let j=0;j<14;j++){
          const arc=(u:number,r:number,k:number):Point=>across(k)(cos(u*PI/14)*r,5.35+sin(u*PI/14)*r*.64)
          const color=j%2?cream:0xf4bb79
          for(const k of [i,i+1])quad(arc(j,5.8,k),arc(j+1,5.8,k),arc(j+1,7.4,k),arc(j,7.4,k),color)
          for(const r of [5.8,7.4])quad(arc(j,r,i),arc(j+1,r,i),arc(j+1,r,i+1),arc(j,r,i+1),color,.84)
        }
      }
    }
    if(key==='Market>Gardens') {
      for(let j=0;j<6;j++)for(const side of [-1,1]){
        const p=across(10+j*4)
        if(side<0 && j<3)continue
        const canvas=(w:number,h:number,u:number):Point=>{
          const [x,y,z]=p(side*w,h)
          return [x+u,y,z]
        }
        for(const u of [-2.4,2.4]) for(const w of [7,11])
          lathe(canvas(w,-6,u),.12,4,[w===7?9.3:10.4,.12,teal])
        quad(canvas(7,0,-2.5),canvas(7,0,2.5),canvas(11,0,2.5),canvas(11,0,-2.5),0xb8724e)
        for(let m=0;m<8;m++) {
          const u=m*.7-2.8
          const color=m%2?cream:roofs[(j+(side+1))%4]
          quad(canvas(6,3,u),canvas(6,3,u+.7),canvas(11.5,4.4,u+.7),canvas(11.5,4.4,u),color)
          quad(canvas(6,3,u),canvas(6,3,u+.7),canvas(6,2.55,u+.7),canvas(6,2.55,u),color,.89)
        }
        quad(canvas(7,0,-2.5),canvas(7,0,2.5),canvas(7,1.1,2.5),canvas(7,1.1,-2.5),teal)
        for(let k=-2;k<=2;k++)
          lathe(canvas(7.4,.92,k),.53,6,[.3,.46,k%2?0xffad23:0xed5235],[.6,0,k%2?0xffcf48:0xf36f3a])
      }
    }
    for(let i=0;i<path.length-1;i++) {
      const a=across(i),b=across(i+1)
      const tunnel=covered(key,(i+.5)/(path.length-1))
      const y=path[i][1]-1.05
      const panel=(u:number,h:number,v:number,k:number,c:number,l=1)=>
        quad(a(u,h),b(u,h),b(v,k),a(v,k),c,l)
      if(y>0 || path[i+1][1]>1.05) {
        const startJoin=seams.get(path[i]),endJoin=seams.get(path[i+1])
        const edge=(s:number)=>startJoin?.get(s)??a(s*4.6,0)
        const end=(s:number)=>endJoin?.get(s)??b(s*4.6,0)
        // Match the centre vertex on the opposite side of the junction.
        // A long edge across it would leave a T junction after packing.
        const color=water?0x279cb9:road
        if(!i && !startJoin){
          tri(edge(-1),end(-1),a(0,0),color)
          tri(a(0,0),end(-1),end(1),color)
          tri(a(0,0),end(1),edge(1),color)
        }else if(i===path.length-2 && !endJoin){
          tri(edge(-1),end(-1),b(0,0),color)
          tri(edge(-1),b(0,0),edge(1),color)
          tri(edge(1),b(0,0),end(1),color)
        }else quad(edge(-1),end(-1),end(1),edge(1),color)
        for(const s of [-1,1]) {
          if(startJoin?.has(s)&&endJoin?.has(s))continue
          const u=startJoin?.get(s)??a(5*s,0),v=endJoin?.get(s)??b(5*s,0)
          const curb=water?0x52ced3:cream
          if(!endJoin?.has(s))tri(edge(s),end(s),v,curb)
          if(!startJoin?.has(s))tri(edge(s),v,u,curb)
          const foot=([x,y,z]:Point):Point=>[x,Math.max(0,y-9),z]
          if(!tunnel)quad(u,v,foot(v),foot(u),0xb17858)
          if(startJoin?.has(s)||endJoin?.has(s))continue
          if(span && i>10 && i<path.length-11) {
            panel(s*4.5,.68,s*4.5,.83,cream)
            if(i%3===0)lathe(a(s*4.5,0),.18,4,[.84,.18,teal])
          }
        }
      }
      if(tunnel) {
        if(!covered(key,(i-.5)/(path.length-1)) && i>0 ||
           !covered(key,(i+1.5)/(path.length-1)) && i<path.length-2) {
          for(const s of [-1,1]){
            lathe(a(12*s,-y),6.8,8,[y+8,6.5,rock],[y+14,4,rock],[y+15,0,leaf])
            lathe(a(6*s,7),7,7,[6,6,rock],[10,0,leaf])
          }
        }
        const blue=key.includes('Crystal')||key.includes('Spring')
        for(const s of [-1,1]) {
          // Leave the shared side open where the Monastery road enters
          // Fern Cave. Keep the vault over both lanes.
          const junction=seams.get(path[i])?.has(s)||seams.get(path[i+1])?.has(s)
          if(!junction)panel(s*5,0,s*5.5,4,blue?0x234a62:0x594558)
          panel(s*5.5,4,s*3,7,blue?0x185a71:0x493c52,.86+.14*rand())
          if(i%5===0) {
            const tip=1+rand()*2.5
            if(!junction)lathe(a(s*4.7,0),.85,5,[1,.6,0x48516a],[tip,0,blue?0x54f7ff:0xf6ae54])
            lathe(a(s*3.6,6.1),.72,5,[-rand()*2.3,0,0x34566c])
          }
        }
        panel(-3,7,3,7,0x30273e)
      }
    }
  }
  // Terracotta shopfronts along the old port. Keep all props clear of roads.
  for(let z=51;z<=193;z+=14)for(let x=-119;x<=105;x+=14) {
    const p=land(x,z)
    if(p[1]<1||closest(x,z).distance<11||rand()<.29)continue
    if(x>65 && z>126 && z<170)continue
    p[1]-=2
    villa(p,8+rand()*8,Math.floor(rand()*4))
  }
  // Stepped rows of vines on the south-facing slopes above the junction.
  for(let x=-139;x<-99;x+=5)for(let z=37;z<=82;z+=4) {
    if(closest(x,z).distance<7)continue
    const p=land(x,z)
    lathe(p,.11,4,[2,.11,0x8e5739])
    for(const s of [-1,1]){
      const b=(v:number,h:number):Point=>[x+v*s,height(x,z+2)+h,z+2]
      const a=(v:number,h:number):Point=>[x+v*s,height(x,z-2)+h,z-2]
      quad(a(1,1.3),b(1,1.3),b(0,2.3),a(0,2.3),s<0?0x538332:0x91bb39)
      quad(a(1,1.3),b(1,1.3),b(.9,.7),a(.9,.7),0x376832)
    }
  }
  const clock=land(-23,88)
  foundation(clock,6,4,cream)
  lathe(clock,6,4,[18,6,cream],[19,7,red],[20,5,cream],[27,5,cream],[27,6,teal],[37,0,teal])
  for(const side of [-1,1]){
    const [x,y,z]=clock
    const dial=(r:number,a:number,depth=3.6):Point=>[x+r*cos(a),y+23.5+r*sin(a),z+side*depth]
    for(let j=0;j<16;j++)tri(dial(0,0),dial(2.65,j*PI/8),dial(2.65,(j+1)*PI/8),teal)
    for(const a of [.5,PI/2])tri(dial(.3,a+1.6,3.72),dial(.3,a-1.6,3.72),dial(2.3,a,3.72),cream)
  }
  // The quay is visible from the launch, with a tall optical signal tower.
  beacon([-111,0,213],21)
  for(const side of [-1,1])for(let j=0;j<6;j++) {
    const x=-92+side*8,z=242-j*7
    lathe([x,0,z],.38,6,[1.3,.38,teal],[1.55,.4,cream],[1.55,0,cream])
    quad([x,1,z],[x+side*3,1,z],[x+side*3,1,z-7],[x,1,z-7],0xba7851)
    if(j%2===0)palm([x+side*2,1,z-3],6+j*.55)
  }
  for(let j=0;j<850;j++) {
    const x=rand()*560-280,z=rand()*490-245,p=land(x,z)
    if(p[1]<.6||closest(x,z).distance<9||z>50&&Math.abs(x)<128)continue
    if(p[1]<10)palm(p,5+rand()*5)
    else if(p[1]<55){
      const h=6+rand()*10
      p[1]-=2
      lathe(p,1,5,[h*.35,.55,0x774332],[h*.35,3.8,0x18624e],[h,0,j%2?0x298154:0x126957])
    } else lathe(p,4,5,[6+rand()*15,0,0x945a43])
  }
  // At the summit, a weather observatory with a copper dome.
  const dome=land(46,-184)
  dome[1]-=6
  foundation(dome,13,12,cream)
  lathe(dome,13,12,[15,13,cream],[18,13,teal],[19,14,cream],
    [20,12,teal],[26,10,0x23a2a2],[31,5,0x4fc7b5],[32,0,cream])
  beacon(land(-244,122),25)
  for(const [x,z] of [[-144,-9],[-152,4],[-164,9],[-158,-14]]) {
    const p=land(x,z)
    foundation(p,5,6,cream)
    lathe(p,5,6,[14,5,cream],[14,7,red],[19,0,red])
  }
  for(const [x,z] of [[149,5],[168,12],[148,29]]) {
    const p=land(x,z)
    foundation(p,4,8,cream)
    lathe(p,4,8,[15,2.2,cream],[18,0,red])
    for(let j=0;j<4;j++){
      const a=j*PI/2+.51
      const blade=(r:number,w:number):Point=>[x+r*cos(a)-w*sin(a),p[1]+13+r*sin(a)+w*cos(a),z+3.2]
      quad(blade(0,0),blade(10,0),blade(10,1.9),blade(0,.3),cream)
    }
  }
  for(const [x,z] of keys) {
    for(let j=0;j<5;j++)palm([x+rand()*17-9,3,z+rand()*16-8],6+rand()*6)
  }
  // Fixed moorings outside the marked navigation channels.
  for(const [x,z] of [[-142,228],[-166,223],[-187,261],[-141,310],[25,328],[286,163],
    [311,124],[354,99],[310,31],[279,-128],[-340,-36],[-319,-120],[66,-315]]){
    const flag=roofs[Math.abs(x)%4]
    lathe([x,0,z],.13,5,[12,.09,teal])
    for(const side of [-1,1]){
      const bow:Point=[x+4.6,1,z],stern:Point=[x-3.9,1,z+side*1.25]
      quad([x-3.6,0,z+side*.8],[x+3.1,0,z+side*.8],bow,stern,cream)
      tri(bow,stern,[x-3.9,1,z],teal)
    }
    tri([x,11,z],[x-4,2,z+1],[x,2,z],cream)
    tri([x,11,z],[x+3.9,2,z-1],[x,2,z],flag)
    tri([x,12,z],[x,11,z],[x-2,11.5,z],red)
  }
  return finishLandscape(sunspire,data,drive)
}
