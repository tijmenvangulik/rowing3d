import { finishLandscape } from './landmarks'
import { coral, beachWidth, cityPoint, district, onSand, beachfront, blocks, channels, coralDrive, elevation, rampLanding, level, grid as places, type Plan } from '../game/coral'
import type { DriveSurface } from '../game/freeDrive'
import type { Point } from '../game/course'

const {cos,sin,PI,hypot}=Math
const ivory=0xffe3bb,pink=0xff4495,mint=0x53ffeb,navy=0x282344,asphalt=0x48455e
const walls=[0xff957f,0x9edcda,0xffdfbc,0xf0abcb,0xc9b2eb,0xffbb77]
const trim=[mint,pink,0xffbe42,0x9caaff]
const glass=[0x284577,0x543968,0x236175]
const bearing=([x,z]:Plan,[u,v]:Plan)=>Math.atan2(v-z,u-x)
const move=([x,z]:Plan,a:number,f:number,r=0):Plan=>[x+f*cos(a)-r*sin(a),z+f*sin(a)+r*cos(a)]
const point=([x,z]:Plan,h:number):Point=>[x,h,z]
const dist=([x,z]:Plan,[u,v]:Plan)=>hypot(x-u,z-v)

export function coralMesh(){
  const data:number[]=[]
  let seed=410
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const pick=(colors:number[])=>colors[Math.floor(rand()*colors.length)]
  function tri(a:Point,b:Point,c:Point,color:number,k=1){
    for(const [x,y,z] of [a,b,c])data.push(x,y,z,(color>>16)*k/255,((color>>8)&255)*k/255,(color&255)*k/255)
  }
  function quad(a:Point,b:Point,c:Point,d:Point,color:number,k=1){
    tri(a,b,c,color,k)
    tri(a,c,d,color,k)
  }
  function slab(corners:Plan[],h:number,top:number,color:number,roof=color){
    const p=corners.map(c=>point(c,top))
    quad(p[0],p[1],p[2],p[3],roof)
    if(h===top)return
    corners.forEach((c,i)=>{
      const j=(i+1)%4
      quad(point(c,h),point(corners[j],h),p[j],p[i],color,
        glass.includes(color)?1:[.97,.79,.68,.86][i])
    })
  }
  function box(o:Plan,a:number,w:number,d:number,y:number,h:number,color:number,roof=color){
    slab([move(o,a,-w/2,-d/2),move(o,a,w/2,-d/2),move(o,a,w/2,d/2),move(o,a,-w/2,d/2)],y,y+h,color,roof)
  }
  function palm(o:Plan,a:number,h:number){
    const crown=move(o,a,1.3)
    for(let i=0;i<4;i++){
      const b=i*PI/2
      quad(point(move(o,b,.34),1.5),point(move(o,b+PI/2,.34),1.5),
        point(move(crown,b+PI/2,.17),h),point(move(crown,b,.17),h),i%2?0x814c53:0x553651)
    }
    for(let i=0;i<9;i++){
      const b=a+2.4*i,r=3.4+rand()*1.6,k=h+1.8-rand()*2.2
      const l=point(move(crown,b,r*.49,-.83),k),m=point(move(crown,b,r*.49,.83),k)
      const c=pick([0x18635a,0x308760,0x429a64,0x80bb56])
      tri(point(crown,h),l,m,c)
      tri(l,m,point(move(crown,b,r),k-1.7),c,.78)
    }
  }
  function building(o:Plan,a:number,w:number,d:number,h:number,tower:boolean){
    const wall=pick(walls),stripe=pick(trim),windows=pick(glass)
    box(o,a,w,d,1.55,4,windows)
    for(const f of [-.4,-.12,.12,.4])
      box(move(o,a,w*f,-d/2),a,.28,.56,1.6,3,wall)
    box(move(o,a,0,-d/2),a,w-.25,.55,1.6,.42,wall)
    box(move(o,a,0,-d/2-1),a,w*.58,2,4.1,.28,stripe)
    box(o,a,w+1.6,d+1.6,4.55,.64,wall)
    box(o,a,w+1.72,d+1.72,4.8,.16,stripe)
    box(o,a,w,d,5.19,h,windows,wall)
    // Projecting corner piers, roof cornices and stepped penthouses.
    for(const i of [-1,1])for(const j of [-1,1])
      box(move(o,a,i*(w-.85)/2,j*(d-.85)/2),a,1.2,1.2,5,h+1,wall)
    box(o,a,w+.9,d+.9,5+h,.92,wall)
    box(o,a,w+1,d+1,5.32+h,.25,stripe)
    if(tower){
      box(o,a,w*.7,d*.74,5.92+h,4,windows,wall)
      box(o,a,w*.72,d*.76,9.92+h,.5,stripe)
      box(o,a,.55,.55,10+h,9,navy)
      box(o,a,.7,.7,19+h,.8,pink)
    }else{
      for(let i=1;i<=Math.floor(h/3.5);i++)
        box(o,a,w+.76,d+.76,5+i*3.5-.36,.36,wall)
      for(const i of [-1,0,1])box(move(o,a,i*.84,0),a,.48,d+.84,1.6,h+6-Math.abs(i),i?wall:stripe)
    }
  }
  const cars:{o:Plan,a:number}[]=[]
  function car(o:Plan,a:number,color:number){
    cars.push({o,a})
    box(o,a,4.55,1.95,1.71,.68,color)
    box(move(o,a,-.19),a,2.45,1.74,2.39,.56,navy,color)
    for(const i of [-1,1]){
      box(move(o,a,i*1.48),a,.67,2.04,1.47,.65,0x17162a)
      box(move(o,a,2.29,i*.6),a,.08,.54,2.02,.2,0xfff6b5)
      box(move(o,a,-2.29,i*.6),a,.08,.54,2.02,.2,0xff2645)
    }
  }
  const drive:DriveSurface=(pose,u,v)=>{
    const y=coralDrive(pose,u,v)
    if(y===undefined)return
    const [east,south]=district(u/100,v/100)
    if(y>240)for(const {o:[x,z],a} of cars){
      const dx=east-x,dz=south-z
      if(dx*dx+dz*dz<11 && Math.abs(dx*cos(a)+dz*sin(a))<2.8 && Math.abs(dx*sin(a)-dz*cos(a))<1.5)return
    }
    return y
  }
  const streetLanding=(id:string)=>id==='Point'||id==='Boardwalk'
  const margin=(id:string)=>streetLanding(id)?10:4
  // The raised boulevard runs down to sea level at each launch ramp.
  for(const [a,b] of channels){
    if(!level(a)&&!level(b))continue
    const o=places[a],end=places[b],angle=bearing(o,end),len=dist(o,end)
    const p=(s:number,r:number,h=0)=>point(move(o,angle,s,r),elevation(a,b,s/len)+h)
    const walk=onSand(a,b)
    // Stop the entire deck (including paint and sidewalks) where the ramp
    // meets water. Sample the full slope in either direction.
    const start=walk?margin(a):level(a)?0:len*rampLanding
    const endDeck=len-(walk?margin(b):level(b)?0:len*rampLanding)
    const count=Math.max(8,Math.ceil((endDeck-start)/7))
    for(let i=0;i<count;i++){
      const s=start+(endDeck-start)*i/count,t=start+(endDeck-start)*(i+1)/count
      if(walk){
        // Timber beach path. Keep the sand visible right up to the planks.
        quad(p(s,-3.2),p(s,3.2),p(t,3.2),p(t,-3.2),i%2?0xc78159:0xd58e60)
        for(const j of [-1,1]){
          quad(p(s,j*3.2,.035),p(s,j*2.95,.035),p(t,j*2.95,.035),p(t,j*3.2,.035),ivory)
          if(s>13&&s<len-13)box(move(o,angle,s,j*3.3),angle,.25,.25,1.24,.74,0x815550,ivory)
        }
        for(let l=0;l<5;l++){
          const f=s+(t-s)*l/5
          quad(p(f,-3,.02),p(f,3,.02),p(f+.065,3,.02),p(f+.065,-3,.02),0x955847)
        }
        continue
      }
      quad(p(s,-8.5),p(s,8.5),p(t,8.5),p(t,-8.5),asphalt)
      for(const j of [-1,1]){
        const r=j*8.5
        quad(p(s,r),p(t,r),point(move(o,angle,t,r),0),point(move(o,angle,s,r),0),navy)
        quad(p(s,r,.025),p(s,j*6,.025),p(t,j*6,.025),p(t,r,.025),0xd3a5a9)
        quad(p(s,j*5.7,.04),p(s,j*5.54,.04),p(t,j*5.54,.04),p(t,j*5.7,.04),ivory)
      }
    }
    if(!walk&&level(a)===level(b)){
      for(let s=28;s<len-20;s+=38+rand()*40){
        const side=rand()<.5?1:-1
        car(move(o,angle,s,side*4.5),angle+(side<0?PI:0),pick([0xe95967,mint,ivory,0xffad25,0xa685ff]))
      }
      for(let s=15;s<len-16;s+=6)
        box(move(o,angle,s),angle,3,.22,1.49,0,0xffcf60)
      for(const offset of [11,len-11])for(let i=-5;i<=5;i++)
        box(move(o,angle,offset,i),angle,2.6,.52,1.5,0,ivory)
      for(let s=23;s<len-16;s+=38){
        const lamp=move(o,angle,s,6.8)
        box(lamp,angle,.17,.17,1.5,6,navy)
        box(move(lamp,angle,0,-1),angle,.26,2.2,7.45,.16,navy)
        box(move(lamp,angle,0,-1.6),angle,.45,1.1,7.3,.15,ivory)
      }
    }
  }
  for(const [id,o] of Object.entries(places))if(level(id)){
    const walk=['Dunes','Surfside','Cabana'].includes(id),r=walk?5.4:streetLanding(id)?11:9
    for(let i=0;i<16;i++)tri(point(o,1.51),point(move(o,i*PI/8,r),1.51),point(move(o,(i+1)*PI/8,r),1.51),walk?0xc78159:asphalt)
  }
  for(const [i,block] of blocks.entries()){
    const center:Plan=[0,0]
    for(const [x,z] of block){center[0]+=x/4;center[1]+=z/4}
    const port=i===12||i===8,park=i===10,arena=i===14

    const lots:{o:Plan,side:number}[]=[]
    for(let j=0;j<4;j++){
      const o=block[j],end=block[(j+1)%4],a=bearing(o,end),len=dist(o,end)
      const nEdge=Math.ceil(len/7)
      for(let k=0;k<nEdge;k++){
        const u=move(o,a,len*k/nEdge),v=move(o,a,len*(k+1)/nEdge)
        tri(point(center,1.6),point(u,1.6),point(v,1.6),port?0x817585:park?0x54986d:0xd39b90)
        quad(point(u,0),point(v,0),point(v,1.6),point(u,1.6),0x916881)
      }
      const tower=[5,6,9].includes(i)
      for(let s=7;s<len-5;s+=port?50:19+rand()*6)
        palm(move(o,a,s,2),a+rand()*PI,7+rand()*6)
      // Reserve the corners for the adjoining frontage, including cornices.
      const setback=port?26:19
      const n=Math.floor((len-2*setback)/25)
      for(let k=0;k<n;k++){
        const street=move(o,a,setback+(k+.5)*(len-2*setback)/n,15)
        if(port){
          for(let m=-1;m<=1;m++)for(let l=0;l<2;l++)
            box(move(street,a,m*5),a,4.6,13,1.6+l*3.1,3,pick([0xc14743,0x247785,0xe49b42,0x645681]))
        }else if(!park&&!arena){
          const w=17+rand()*5,h=Math.floor(2+rand()*(tower?12:4))*3.5
          if(lots.some(l=>l.side!==j && dist(l.o,street)<31))continue
          lots.push({o:street,side:j})
          // Leave a clear lot across the road from each industrial approach.
          // Keep the random stream stable for the other neighbourhoods.
          const [x,z]=cityPoint(...street)
          if(hypot(x+221,z+165)<26||hypot(x+191,z-157)<24){
            pick(walls);pick(trim);pick(glass)
          }else building(street,a,w,16,h,tower)
        }
      }
    }
    if(port){
      for(const r of [-16,16])box(move(center,0,r),0,3,4,1.6,33,0xf47639)
      box(center,0,82,4,34,3,0xff9b36)
      box(move(center,0,-32),0,.3,.3,18,16,navy)
      box(move(center,0,-32),0,10,4,14,4,0xca4746)
    }else if(arena){
      // A flared arena roof and floodlight banks mark the southern waterfront.
      const rim=(j:number,r:number,h:number):Point=>{
        const a=j*PI/16
        return [center[0]+r*1.32*cos(a),h,center[1]+r*sin(a)]
      }
      for(let j=0;j<32;j++){
        for(const [r,h,s,k,color] of [[30,1.6,38,14,0x43527a],[38,14,39,15,pink],
          [39,15,41,21,ivory],[41,21,25,25,0xff8b62]]){
          quad(rim(j,r,h),rim(j+1,r,h),rim(j+1,s,k),rim(j,s,k),color,.83+.17*cos(j*.2))
        }
        if(j%8===4){
          const [x,,z]=rim(j,39,20)
          box([x,z],0,.7,.7,1.6,34,navy)
          box([x,z],j*PI/16+PI/2,9,1,33,4,ivory)
        }
      }
    }else if(park){
      // Double rim and lit gondolas above the waterfront lawns.
      const hub=point(center,30)
      for(let k=0;k<32;k++){
        const rim=(j:number,z:number,r:number)=>point(move(center,0,r*cos(j*PI/16),z),30+r*sin(j*PI/16))
        for(const z of [-1,1])quad(rim(k,z,25),rim(k+1,z,25),rim(k+1,z,24.3),rim(k,z,24.3),z<0?pink:mint)
        if(k%2===0){
          tri(hub,rim(k,0,25),rim(k+.1,0,25),ivory)
          const [x,y,z]=rim(k,0,25)
          box([x,z],0,2.8,3,y-2,2,trim[k/2%4])
        }
      }
      for(const s of [-1,1])tri(hub,point(move(center,0,12*s),1.6),point(move(center,0,8*s),1.6),navy)
    }else if([5,6,9].includes(i))building(center,0,30,32,68+i*3,true)
  }
  // Sun-bleached sand, a wet intertidal strip and a line of cabanas.
  const shoreX=(z:number)=> {
    const i=z<-158?0:z<69?1:2
    const [x,v]=beachfront[i],[u,t]=beachfront[i+1]
    return x+(u-x)*(z-v)/(t-v)
  }
  for(let z=-344;z<162;z+=4){
    const profile=(v:number)=>{
      const x=shoreX(v),w=beachWidth(v)
      return [[x+6,1.29,v],[x+51,1.29,v],[x+w-4,.19,v],[x+w,0,v]] as Point[]
    }
    const a=profile(z),b=profile(z+4)
    for(let j=0;j<3;j++)quad(a[j],b[j],b[j+1],a[j+1],j===2?0xffb566:0xffdf99)
  }
  for(let z=-311;z<151;z+=17){
    const x=shoreX(z)
    if(Math.abs(z-4)<10||z<-300)continue
    if(rand()<.8)palm([x+12,z],PI*.5,8+rand()*5)
    const c:Plan=[x+(z>5?36:z%3===0?28:52),z],color=pick(trim)
    box(c,0,.14,.14,1.2,2.5,ivory)
    for(let i=0;i<10;i++)
      tri(point(c,4.2),point(move(c,i*PI/5,2.9),3.1),point(move(c,(i+1)*PI/5,2.9),3.1),i%2?ivory:color)
    for(const side of [-1,1]){
      const chair=move(c,.24,1.6,side*1.15)
      box(chair,.24,2.6,1.1,1.31,.29,ivory,color)
      box(move(chair,.24,-1),.24,.48,1.1,1.6,.55,color)
    }
  }
  for(const z of [-270,-155,-36,98]){
    const hut:Plan=[shoreX(z)+26,z]
    for(const i of [-1,1])for(const j of [-1,1])box(move(hut,0,i*1.8,j*2),0,.3,.3,1.29,2.4,ivory)
    box(hut,0,6,7,3.65,.38,ivory)
    box(hut,0,4,5,4,1.5,0xfb5968)
    box(hut,0,4,5,5.5,1.4,0x177587)
    box(hut,0,5.8,6.5,6.9,.45,mint)
    box(hut,0,.13,.13,7.35,3,ivory)
    tri(point(hut,10.4),point(hut,9),point(move(hut,0,3),9.7),pink)
    for(let i=0;i<7;i++)box(move(hut,0,3+i*.46),0,.53,1.7,3.58-i*.35,.22,ivory)
  }
  // Striped navigation light on the headland, visible along the strand.
  const beacon:Plan=[352,-308]
  for(let i=0;i<7;i++)box(beacon,.24,7-i*.5,7-i*.5,1.29+i*4,4,i%2?0xeb4766:ivory)
  box(beacon,.24,7,7,29.29,.85,navy)
  box(beacon,.24,3.4,3.4,30,3,0xffee82)
  box(beacon,.24,5,5,33,1,0xe94765)
  for(const [x,z] of [[424,-105],[402,-240],[430,120]] as Plan[]){
    box([x,z],0,2,9,0,1,ivory)
    box([x,z],0,.12,.12,1,13,navy)
    for(const j of [-1,1])tri([x,1.5,z],[x,14,z],[x,1.5,z+j*4],j>0?ivory:pink)
  }
  // Bake the curved plan into the static mesh, once at load.
  for(let i=0;i<data.length;i+=6){
    const [x,z]=cityPoint(data[i],data[i+2])
    data[i]=x
    data[i+2]=z
  }
  return finishLandscape(coral,data,drive)
}
