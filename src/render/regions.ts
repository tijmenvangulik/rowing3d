import { finishLandscape } from './landmarks'
import { acceleratorLine, canyon, garden, crown, meridian, monsoon, regions, type Region } from '../game/regions'
import { step, side, limit } from '../game/waterways'
import type { Point } from '../game/course'
import type { DriveSurface } from '../game/freeDrive'
import type { WaterStyle } from './water'

const {sin,cos,PI,hypot}=Math
const sand=0xffce82,iron=0x322b42,gold=0xffbc45,light=0xfff2ac,red=0xce342a,
  wood=0x663b35,slate=0x294464,stone=0xe1c9a2,steel=0x465379,white=0xd5e7ff,cyan=0x4afff8

const base={bounds:{x:0,z:0,size:1024,span:800},foam:0xeafff8,sun:0xffedb3,direction:[-.64,1,-1.12] as Point}
export const styles:Record<string,WaterStyle>={
  Copper:{...base,strata:true,sky:0x397ed2,horizon:0xffd3ab,deep:0x075671,shelf:0x4db998,direction:[-.65,.49,-1],chop:.67},
  Lanterns:{...base,night:true,sky:0x21114d,horizon:0xcc708c,deep:0x141238,shelf:0x4c4773,sun:0xffdfa9,direction:[.23,.26,-1],chop:.34},
  Crownmere:{...base,sky:0x438ed6,horizon:0xfff6cd,deep:0x115c77,shelf:0x77b997,chop:.87},
  Monsoon:{...base,rain:true,sky:0x304361,horizon:0xa3c0c3,deep:0x0b3843,shelf:0x57977f,chop:.76},
  Meridian:{...base,planet:true,night:true,sky:0x0a0b24,horizon:0x635ba0,deep:0x100e39,shelf:0x134578,chop:.45,sun:0xbdf3ff,direction:[.61,.21,-1]}
}
export const regionalWorlds=regions.map(r=>({
  course:r.course,mesh:()=>landscape(r),style:styles[r.id]
}))

// All scenery is built once, in metres. Local axes follow the tangent of a
// named passage so a landmark remains aligned when its approach is edited.
export function landscape(region:Region){
  const data:number[]=[],h=region.heights()
  const desert=region===canyon,grove=region===garden,meadow=region===crown,space=region===meridian,rain=region===monsoon
  let seed=region.course.start.charCodeAt(0)
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const pick=(colors:number[])=>colors[Math.floor(rand()*colors.length)]
  function tri(a:Point,b:Point,c:Point,color:number,k=1){
    for(const [x,y,z] of [a,b,c])data.push(x,y,z,k*(color>>16)/255,k*(color>>8&255)/255,k*(color&255)/255)
  }
  function quad(a:Point,b:Point,c:Point,d:Point,color:number,k=1){
    tri(a,b,c,color,k)
    tri(a,c,d,color,k)
  }
  const obstacles:{x:number,z:number,r:number}[]=[]
  const drive:DriveSurface=(_,u,v)=>{
    const x=u/100,z=v/100
    if(region.elevation(x,z)>.01)return
    for(const o of obstacles)if((x-o.x)**2+(z-o.z)**2<o.r*o.r)return
    return 105
  }
  function frame(x:number,z:number,a=0){
    const dx=cos(a),dz=sin(a)
    const p=(r:number,y:number,s:number):Point=>[x-dz*r+dx*s,y,z+dx*r+dz*s]
    const block=(r:number,s:number,size:number)=>{
      const [x,,z]=p(r,0,s)
      obstacles.push({x,z,r:size+.5})
    }
    function box(r:number,y:number,s:number,w:number,height:number,d:number,color:number,roof=color){
      const corner=(i:number,k:number)=>p(r+[-1,1,1,-1][i%4]*w/2,k,s+[-1,-1,1,1][i%4]*d/2)
      const top=y+height
      for(let j=0;j<4;j++)quad(corner(j,y),corner(j+1,y),corner(j+1,top),corner(j,top),color,[.9,.76,.68,1][j])
      quad(corner(0,top),corner(1,top),corner(2,top),corner(3,top),roof)
    }
    function drum(r:number,y:number,s:number,base:number,top:number,height:number,color:number,n=8,cap=true){
      const point=(i:number,t:number,h:number)=>p(r+t*cos(i*2*PI/n),y+h,s+t*sin(i*2*PI/n))
      for(let i=0;i<n;i++){
        const u=point(i,top,height),v=point(i+1,top,height)
        const k=.81+.19*sin(i*2*PI/n+.75)
        tri(point(i,base,0),point(i+1,base,0),u,color,k)
        if(top){
          tri(u,point(i+1,base,0),v,color,k)
          if(cap)tri(u,v,p(r,y+height,s),color)
        }
      }
    }
    return {p,block,box,drum}
  }
  function at(key:string,t:number){
    const path=region.course.paths![key],i=Math.floor(t*(path.length-1))
    const [x,,z]=path[i],[u,,v]=path[i+1]
    return frame(x,z,Math.atan2(v-z,u-x))
  }
  function ground(a:Point,b:Point,c:Point){
    const high=Math.max(a[1],b[1],c[1])
    if(!high)return
    const u=(b[1]-a[1])/step,v=(c[1]-a[1])/step
    const grade=hypot(u,v)
    const color=desert?(high<5?sand:grade>1.3?0xbe5030:grade>.65?0xe27638:0xffae59):
      grove?(grade>.65?0x70506b:high>2?0x396262:0x5c8065):
      meadow?(grade>.48?0x847970:high<1.65?0xe4c27c:0x85b540):rain?(grade>.52?0x39575b:high<1.6?0x847761:0x387458):steel
    tri(a,b,c,color,.83+.17*(u+v*.75)/hypot(1,grade)+.09*rand())
  }
  for(let j=0;j<side-1;j++)for(let i=0;i<side-1;i++){
    const k=j*side+i,y=h[k],x=i*step-limit,z=j*step-limit
    const a:Point=[x,y,z],b:Point=[x+step,h[k+1],z],c:Point=[x,h[k+side],z+step],d:Point=[x+step,h[k+side+1],z+step]
    ground(a,b,c)
    ground(d,c,b)
    if(space||y<.9||Math.abs(x)>369||Math.abs(z)>369||rand()>(grove ? .033 : meadow ? .046 : .022))continue
    const {box,drum}=frame(x,z,rand()*PI)
    if(rain){
      // Leaning palms with split drooping fronds.
      const {p}=frame(x,z,rand()*PI)
      const height=6+rand()*11
      drum(0,y-1,0,.56,.28,height+1,wood,5)
      for(let j=0;j<8;j++){
        const a=j*PI/4,r=4+rand()*3
        const leaf=(d:number,h:number,w:number)=>p(d*cos(a)-w*sin(a),y+height+h,d*sin(a)+w*cos(a))
        const color=pick([0x448650,0x196755,0x75aa45,0x22534c])
        const b=leaf(.5*r,1,-1),c=leaf(.5*r,1,1)
        tri(leaf(0,0,0),b,c,color)
        tri(c,b,leaf(r,-rand()*3,0),color,.76)
      }
      continue
    }
    if(desert){
      if(y>8)continue
      box(0,y-1,0,.63,6,.63,0x407356)
      for(const j of [-1,1]){
        box(j*.59,y+1.6+j*.6,0,1.4,.46,.52,0x477b54)
        box(j*1.18,y+1.6+j*.6,0,.48,1.7,.52,0x548457)
      }
    }else{
      const r=2+rand()*2.4
      box(0,y-1,0,.66,r+1.4,.66,wood)
      const tree=grove?pick([0xf984ae,0xffb9c9,0xac507e,0x357062]):pick([0x35673c,0x698a28,0x34704b,0xb59c29])
      if(grove){
        for(const s of [-1,1]){
          drum(r*.65*s,y+r*.84,r*.32*s,r*.55,r*.88,r*.48,tree,5,false)
          drum(r*.65*s,y+r*1.32,r*.32*s,r*.88,0,r*.56,tree,5)
        }
      }
      drum(0,y+r,0,r*.85,r,r*.75,tree,5,false)
      drum(0,y+r*1.75,0,r,r*.36,r*.6,tree,5)
    }
  }

  if(desert){
    // Uneven rock voussoirs form a thick arch over the river.
    function arch(key:string,t:number,w:number,rise:number){
      const {p,block,drum}=at(key,t)
      for(const sign of [-1,1]){
        const r=sign*(w+5)
        block(r,0,6)
        drum(r,0,0,8,6,12,0xb0462c)
        drum(r,12,0,6,5,5,0xf28449)
        drum(r,17,0,5,3,sign<0?19:9,0xd76736)
      }
      const ring=(k:number,outer:number,z:number)=>{
        const a=k*PI/18
        return p((w+outer*(6+sin(k*2)))*cos(a),5+(rise+outer*(6+cos(k*3)))*sin(a),z*(3.5+outer))
      }
      for(let i=0;i<18;i++){
        for(const j of [-1,1])quad(ring(i,0,j),ring(i+1,0,j),ring(i+1,1,j),ring(i,1,j),0xe67340,.96+.07*sin(i*3))
        for(const k of [0,1])quad(ring(i,k,-1),ring(i+1,k,-1),ring(i+1,k,1),ring(i,k,1),k?sand:0x913428)
      }
    }
    arch('Prospect>Span',.55,14,22)
    arch('Pueblo>Steps',.42,10,12)
    arch('Flint>Gulch',.56,16,30)
    for(const key of ['Well>Split','Crown>Wash','Delta>Chimney','Raven>Bluff']){
      for(const t of [.24,.46,.68]){
        const {drum,block}=at(key,t)
        const r=(t===.46?-1:1)*(region.widths[key]+1)
        const y=18+rand()*41
        block(r,0,6)
        drum(r,0,0,7,3,y,0xd76a35,7)
        drum(r,y,0,4.8,4,3,0x93372d,7)
        drum(r,y+3,0,4,2,3,sand,7)
      }
    }
    for(const key of ['Kiln>Pueblo','Bend>Mine','Reeds>Delta']){
      for(let i=0;i<6;i++){
        const {box,block}=at(key,.22+.103*i)
        const r=region.widths[key]-2
        block(r,0,6)
        const height=5+rand()*6
        box(r,0,0,10,height,11,0xe8995a,sand)
        box(r,height,0,7,4,7,0xe8ab72,sand)
        for(const j of [-1,0,1])box(r-5,height-3,j*3,.25,1.6,1.1,iron)
        for(let j=-3;j<=3;j++)box(r-5,height-.6,j*1.5,1.6,.24,.24,wood)
      }
    }
  }
  if(grove){
    function pagoda(x:number,z:number,n:number){
      const {drum,block,box}=frame(x,z)
      block(0,0,7)
      let h=region.elevation(x,z)
      drum(0,0,0,8,7,h+2,iron)
      for(let i=0;i<n;i++){
        const w=8-i*.73
        drum(0,h+2,0,w*.75,w*.75,3.3,red)
        drum(0,h+3,0,w*.77,w*.77,1.55,light)
        for(let j=0;j<8;j++)box(w*.78*cos(j*PI/4),h+2,w*.78*sin(j*PI/4),.46,3.5,.46,wood)
        drum(0,h+5.3,0,w*1.28,w*1.28,.28,gold)
        drum(0,h+5.58,0,w*1.3,w*.58,1.8,iron)
        h+=5.32
      }
      drum(0,h+2,0,4,0,4,iron)
      drum(0,h+5.5,0,.62,.08,6,gold)
    }
    pagoda(-91,25,5)
    pagoda(51,-5,3)
    pagoda(157,-114,4)
    pagoda(12,-276,7)
    pagoda(-154,105,4)
    // A flotilla of rice-paper lanterns drifts along the edge of the channel.
    for(let i=0;i<50;i++){
      const {box}=at('Festival>Gate',.09+.8*i/50)
      const r=(i%2?1:-1)*(4+rand()*7),size=.45+.56*rand()
      box(r,0,0,size,.16,size,wood)
      box(r,.16,0,size*.82,size,size*.82,i%3?0xff9a44:light)
      box(r,.16+size,0,size,.065,size,red)
    }
    for(const key of ['Tea>Lanterns','Cedar>Temple','Reed>Lotus']){
      const {p,box,block,drum}=at(key,.56)
      for(const s of [-1,1]){
        block(s*9,0,1)
        box(s*9,0,0,1.1,12,1.1,red)
        box(s*9,0,0,1.4,2,1.4,iron)
        box(s*6,7,0,.1,3,.1,gold)
        drum(s*6,5.2,0,.84,.84,2,light)
      }
      box(0,9,0,23,.68,1,red)
      box(0,11.5,0,26,.68,2,red)
      for(let j=-7;j<7;j++){
        const e=(i:number,z:number)=>p(i*2,12.1+i*i*.038,z)
        quad(e(j,-2),e(j,2),e(j+1,2),e(j+1,-2),iron)
      }
    }
    for(const [key,w] of Object.entries(region.widths)){
      for(let i=0;i<6;i++){
        const {drum,box,block}=at(key,.15+i*.14)
        const r=(i%2?1:-1)*(w-3)
        block(r,0,.6)
        box(r,0,0,.28,2,.28,iron)
        drum(r,1.8,0,.58,.58,1.14,i%3?light:0xff552d,6)
        drum(r,2.94,0,.84,.08,.6,iron,6)
      }
    }
    for(const key of ['Orchid>Pavilion','Willow>Fan','Drums>Heron']){
      const {p}=at(key,.5)
      for(let i=-9;i<9;i++){
        const edge=(j:number,s:number,h:number)=>p(j*2,8-j*j*.09+h,s)
        for(const s of [-2,2]){
          quad(edge(i,s,0),edge(i,s,1),edge(i+1,s,1),edge(i+1,s,0),red)
          quad(edge(i,s,2),edge(i,s,2.25),edge(i+1,s,2.25),edge(i+1,s,2),red)
        }
        quad(edge(i,-2,1),edge(i,2,1),edge(i+1,2,1),edge(i+1,-2,1),wood)
      }
    }
  }
  if(meadow){
    // The keep is visible from both sides of the moat. Outer gatehouses
    // line up with the two narrow entrances and lead the eye inside.
    function tower(x:number,z:number,w:number,y:number,spire=true){
      const {block,drum,box,p}=frame(x,z)
      block(0,0,w)
      drum(0,0,0,w,w,y,stone,12)
      drum(0,y-3,0,w,w+1,2,0xad9183,12)
      drum(0,y-1,0,w+1,w+1,2,stone,12)
      if(spire){
        drum(0,y+1,0,w+2,0,w*2,slate,12)
        box(0,y+w*2,0,.32,6,.32,wood)
        tri(p(0,y+w*2+6,0),p(0,y+w*2+3,0),p(6,y+w*2+4,0),red)
      }
      for(let j=0;j<12;j++){
        const a=j*PI/6
        if(!spire)box(w*cos(a),y+1,w*sin(a),2.2,2.6,2.2,stone)
        box(w*cos(a),y-9,w*sin(a),1.1,3,1.1,iron)
      }
    }
    const keep=frame(90,-32)
    keep.box(0,0,0,91,27,90,0xab9983)
    keep.box(0,27,0,56,16,68,stone)
    for(const dx of [-44,44])for(const dz of [-45,45])tower(90+dx,-32+dz,11,37,dx>0||dz<0)
    tower(86,-27,16,64)
    tower(65,-60,9,56)
    tower(104,-14,9,50)
    for(const key of ['Ford>Drawbridge','Northgate>Herald']){
      const {box,p}=at(key,.72)
      for(const s of [-1,1]){
        const [x,,z]=p(15*s,0,0)
        tower(x,z,7,25,true)
        box(15*s,11,-7.4,2.4,7.6,.3,red)
        box(15*s,13,-7.62,2.2,.7,.2,gold)
      }
      box(0,10,0,30,6,7,stone)
      for(let i=-6;i<=6;i++)box(i*2,16,0,1.2,1.7,7,stone)
    }
    for(const [key,sign] of [['Mill>Sheep',1],['Chapel>Mill',-1],['Herald>Farm',1],['Banner>Jetty',-1]] as const){
      const {drum,p,block}=at(key,.41)
      const r=sign*(region.widths[key]+1)
      block(r,0,5)
      drum(r,0,0,5.6,3.3,16,0xffebc6)
      drum(r,16,0,4.6,0,6,0xc2472c)
      for(let i=0;i<4;i++){
        const a=i*PI/2+.55
        const blade=(d:number,w:number)=>p(r+cos(a)*d-sin(a)*w,13+sin(a)*d+cos(a)*w,-5)
        quad(blade(0,0),blade(11,0),blade(11,2),blade(2,.5),0xfff3c4)
        quad(blade(0,0),blade(11,0),blade(11,-.3),blade(0,-.3),wood)
      }
    }
    for(const key of ['Sheep>Ford','Orchard>Chapel','Abbey>Herald','Tower>Farm']){
      for(let i=0;i<6;i++){
        const {p,box,block}=at(key,.19+i*.12)
        const r=(i%2===0?1:-1)*(region.widths[key]+3)
        block(r,0,6)
        box(r,0,0,10,6,9,0xffdda1)
        const roof=pick([red,slate,wood])
        for(const s of [-1,1]){
          quad(p(r-6,6,s*5),p(r+6,6,s*5),p(r+6,10,0),p(r-6,10,0),roof,s<0?.78:1)
          tri(p(r+s*5,6,-5),p(r+s*5,6,5),p(r+s*5,10,0),stone)
          box(r+s*5,2,0,.4,3,1.7,wood)
        }
      }
    }
  }
  if(rain){
    const saffron=0xffae25,teal=0x128a91,coral=0xe54730
    // Dense low mangroves along the west cut. Buttress roots straddle
    // the waterline while leaving the middle of the channel open.
    for(const key of ['Mango>Roots','Roots>Mudflat','Roots>Spice','Rice>Mango']){
      for(let i=0;i<18;i++){
        const {block,drum,p}=at(key,.14+i*.041)
        const r=(i%2?1:-1)*(region.widths[key]+rand()*5-1)
        const h=4+rand()*4
        block(r,0,3)
        drum(r,1,0,.85,.46,h,wood,6,false)
        for(let j=0;j<6;j++){
          const a=j*PI/3,u=r+3*cos(a),s=3*sin(a)
          const top=p(r,3,0),foot=p(u,-.2,s)
          for(const sign of [-1,1])tri(foot,top,p(u+sign*.55*sin(a),.6,s-sign*.55*cos(a)),wood)
        }
        const leaf=pick([0x13493e,0x2d7051,0x467c3e])
        drum(r,h-1,0,2,5,2,leaf,6,false)
        drum(r,h+1,0,5,2,2,leaf,6)
      }
    }
    // Asymmetric battened sails mark the long open crossing.
    for(const key of ['Mudflat>Sampan','Sandbar>Reef','Reef>Buoy','Buoy>Cape']){
      for(const [t,r] of [[.23,-22],[.61,28],[.77,16]]){
        const {block,box,p}=at(key,t)
        block(r,0,7)
        box(r,-.35,0,3,1.4,12,wood)
        box(r,.97,0,3.3,.24,12,gold)
        box(r,1,0,.21,14,.21,wood)
        const canvas=pick([coral,stone,saffron])
        for(let i=0;i<5;i++){
          const span=(j:number)=>6-j*j*.17
          const tip=(j:number)=>p(r,3+j*2.2,span(j))
          quad(p(r,3+i*2.2,-1),tip(i),tip(i+1),p(r,5.2+i*2.2,-1),canvas,1-i*.055)
          box(r,3+i*2.2,span(i)/2-.5,.17,.14,1+span(i),wood)
        }
        tri(p(r,2,-1),p(r,2,-6),p(r,11,-1),stone)
      }
    }
    // Floating produce stalls. Striped canopies slope toward the water.
    for(const key of ['Market>Silk','Silk>Fork','Bamboo>Market','Fork>Spice','East>Heron']){
      for(const sign of [-1,1])for(let i=0;i<6;i++){
        if(key!=='Market>Silk'&&rand()<.45)continue
        const {p,box,block,drum}=at(key,.12+i*.137+rand()*.03)
        const r=sign*(region.widths[key]-2-rand()*2)
        const cloth=pick([saffron,coral,teal,0xb43866])
        block(r,0,5)
        box(r,-.35,0,5,1,8,wood)
        box(r+sign,0.65,0,3,4,7,pick([wood,slate,0x995239]))
        box(r-sign*.55,2.2,0,.12,1.4,5,light)
        for(const s of [-3,3])box(r-sign*2,.6,s,.2,3,.2,wood)
        for(let j=-4;j<4;j++){
          const color=j%2?cloth:stone
          const edge=(s:number)=>p(r-sign*3,3.5,s)
          quad(edge(j),edge(j+1),p(r+sign*3,5,j+1),p(r+sign*3,5,j),color)
          quad(edge(j),edge(j+1),p(r-sign*3,3,j+1),p(r-sign*3,3,j),color)
        }
        for(let j=-2;j<=2;j++){
          drum(r-sign*1.5,.65,j,.4,.54,.56,0xad6635,5)
          drum(r-sign*1.5,1.21,j,.55,.22,.36,pick([saffron,coral,0xa4cc43]),5)
        }
      }
    }
    // Limestone sea stacks mark the outside of bends. Small gold stupas
    // pick out the eastern passage even in the mist.
    for(const [key,sign,height] of [
      ['Market>Silk',-1,38],['Lime>Gorge',-1,54],['Gorge>Rainfall',1,74],
      ['Rainfall>Clove',-1,52],['Heron>Jade',-1,42],['Needle>Shrine',1,65],
      ['Shrine>Cape',-1,37],['Buoy>Cape',1,55],['Reef>Buoy',1,32],
      ['Sandbar>Reef',1,25],['Mudflat>Sampan',1,39]
    ] as const){
      const {drum,block}=at(key,.52)
      const r=sign*(region.widths[key]+23)
      for(let j=0;j<3;j++){
        const u=r+j*sign*7,s=(j-1)*16,h=height*(j===1?1:.58)
        block(u,s,14)
        drum(u,-1,s,14,11,h,0x405b60,7)
        drum(u,h-1,s,11,8,6,0x22604d,7)
        drum(u,h+5,s,8,3,3,0x578948,7)
      }
      if(key.includes('Shrine')||key==='Lime>Gorge'){
        drum(r,height*.58+6,-16,5,3,6,stone)
        drum(r,height*.58+12,-16,6,2,5,gold)
        drum(r,height*.58+17,-16,2,0,10,light)
      }
    }
  }
  if(space){
    // A clear axis through the accelerator. The rings get larger on approach
    // to the transfer station, then taper off toward the outer launch deck.
    for(const {x,z,dx,dz,radius:r,gold:strong} of region.course.rings!) {
      const accent=strong?gold:cyan
      const {p,block,box}=frame(x,z,Math.atan2(dz,dx))
      const point=(i:number,k:number,z:number)=>p(k*cos(i*PI/16),r*.39+k*sin(i*PI/16),z)
      for(let i=0;i<32;i++){
        if(sin((i+.5)*PI/16)<-.42)continue
        for(const s of [-1,1]){
          const q=(j:number,h:number)=>point(j,h,s*1.45)
          quad(q(i,r),q(i+1,r),q(i+1,r+2.7),q(i,r+2.7),i%4?white:steel)
          quad(q(i,r-.55),q(i+1,r-.55),q(i+1,r),q(i,r),accent)
        }
        quad(point(i,r,-1.45),point(i,r,1.45),point(i+1,r,1.45),point(i+1,r,-1.45),accent)
        quad(point(i,r+2.7,-1.45),point(i,r+2.7,1.45),point(i+1,r+2.7,1.45),point(i+1,r+2.7,-1.45),steel)
      }
      for(const s of [-1,1]){
        box(s*r,0,0,6,4,6,steel,white)
        block(s*r,0,4)
      }
    }
    const dock=at('Launch>Pulse',.33)
    for(const s of [-1,1]){
      dock.block(s*23,0,10)
      dock.drum(s*23,0,0,8,10,4,steel)
      dock.drum(s*23,4,0,10,10,.55,cyan)
      dock.drum(s*23,4.55,0,10,11,1,white)
      for(let j=0;j<3;j++){
        const r=s*(18+j*5),h=9+j*5
        dock.box(r,5,0,3,h,4,iron)
        dock.box(r,5+h,0,3,1,4,gold)
        dock.box(r,5+h,0,.3,h,.3,white)
      }
    }
    for(const key of ['Dish>Beacon','Core>Gate','Drone>South','Dock>Hub','Lift>Relay','Apex>Fuel']){
      const {block,box,drum,p}=at(key,.5)
      for(const s of [-1,1]){
        const r=s*36,h=s===1?45:22
        block(r,0,14)
        drum(r,0,0,12,8,h,steel)
        drum(r,h,0,8,22,7,white)
        drum(r,h+7,0,22,22,1.3,cyan)
        drum(r,h+8.3,0,22,12,5,iron)
        drum(r,h+13.3,0,12,10,1,white)
        box(r,h+14,0,1,25,1,steel)
        box(r,h+39,0,1.4,1.5,1.4,gold)
        for(let j=0;j<5;j++)box(r-s*9,3+j*3,0,.6,.6,8,cyan)
      }
      for(let i=-4;i<=4;i++)quad(p(i*7,40,-4),p(i*7,40,4),p(i*7+6,40,4),p(i*7+6,40,-4),iron)
      for(const side of [-1,1])box(0,39,side*4.45,75,1.18,1,white)
    }
    for(const [key,w] of Object.entries(region.widths)){
      if(acceleratorLine.includes(key)||key==="Dock>Cradle")continue
      for(const t of [.28,.57,.75]){
        const {block,box,drum}=at(key,t)
        const r=(t===.57?-1:1)*w
        const height=6+rand()*14
        block(r,0,4)
        drum(r,0,0,4,2,height,steel,6)
        box(r,height,0,4,.65,4,t<.5?gold:cyan)
        for(const j of [-1,1]){
          box(r+j*8,height+1,0,13,.44,6,white,0x2f347e)
          for(let k=-2;k<=2;k++)box(r+j*8+k*2.4,height+1.44,0,.11,.08,6,white)
        }
      }
    }
  }
  return finishLandscape(region.course,data,drive)
}
