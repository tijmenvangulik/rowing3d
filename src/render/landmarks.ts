import sites from './sites.json'
import type {Course,Point} from '../game/course'
import type {DriveSurface} from '../game/freeDrive'

// Site entries are [model, east, south, base height] in world metres.
// The front (+Z) faces the junction. Bake into the existing static batches.
export function finishLandscape(course:Course,data:number[],surface:DriveSurface){
  const solids:{x:number,z:number,r:number,top:number}[]=[]
  const {cos,sin,PI,hypot}=Math
  const ivory=0xffedc4,red=0xe34436,blue=0x256090,ink=0x222843,gold=0xffb42e,
    aqua=0x4eead9,wood=0x854834,stone=0x938585
  const space=course.id==='meridian',trim=space?aqua:gold
  for(const [name,site] of Object.entries(sites[course.id as keyof typeof sites]??{})){
    const [kind,x,z,y]=site as [string,number,number,number]
    const [u,v]=course.nodes[name]
    const angle=Math.atan2(u-x,-v-z)
    const p=(a:number,b:number,c:number):Point=>[x+a*cos(angle)+c*sin(angle),y+b,z+c*cos(angle)-a*sin(angle)]
    const tri=(a:Point,b:Point,c:Point,color:number,k=1)=>{
      for(const q of [a,b,c])data.push(...q,k*(color>>16)/255,k*(color>>8&255)/255,k*(color&255)/255)
    }
    const quad=(a:Point,b:Point,c:Point,d:Point,color:number,k=1)=>{
      tri(a,b,c,color,k);tri(a,c,d,color,k)
    }
    function block(a:number,b:number,c:number,w:number,h:number,d:number,color:number,taper=1,n=4){
      const corner=(i:number,f:number)=>{
        const t=(i+.5)*2*PI/n,s=(n===4?.707107:.5)*(f?taper:1)
        return p(a+w*s*cos(t),b+h*f,c+d*s*sin(t))
      }
      for(let i=0;i<n;i++){
        const A=corner(i,0),B=corner(i+1,0),C=corner(i+1,1),D=corner(i,1)
        const light=.8+.18*cos((i+1)*2*PI/n-1)
        tri(A,B,C,color,light)
        if(taper)tri(A,C,D,color,light)
        if(taper&&i>0&&i<n-1)tri(corner(0,1),D,C,color)
      }
    }
    function beam(a:Point,b:Point,w:number,color:number){
      const l=hypot(b[0]-a[0],b[1]-a[1])||1
      const side=(q:Point,s:number)=>p(q[0]+s*w*(a[1]-b[1])/l,q[1]+s*w*(b[0]-a[0])/l,q[2])
      quad(side(a,-1),side(a,1),side(b,1),side(b,-1),color)
      const edge=([i,j,k]:Point,s:number)=>p(i,j,k+w*s)
      quad(edge(a,-1),edge(a,1),edge(b,1),edge(b,-1),color,.78)
    }
    const ball=(a:number,b:number,c:number,r:number,color:number)=>{
      block(a,b-r,c,r,r, r,color,2,7)
      block(a,b,c,r*2,r,r*2,color,.43,7)
    }
    const post=(a:number,h:number,color=wood,c=0)=>block(a,0,c,.48,h,.48,color)
    const roof=(h:number,color:number)=>block(0,h,0,12,3,8,color,.22)
    const sides=[-1,1]
    const platform=space?ink:course.id==='copper'?0xad5935:wood
    // Watercraft sit directly in the water. Piers stand on their piles.
    if(space){
      block(0,-.3,0,11,1.2,9,ink,.84,8)
      block(0,.9,0,9.6,.18,7.8,aqua,1,8)
    }else if(course.id==='coral'&&y>0){
      block(0,-.15,0,14,.34,10,stone)
    }else if(kind!=='ferry'&&kind!=='buoy'&&kind!=='pier'){
      block(0,-y-.18,0,14,y+.54,11,platform,.79,8)
    }
    solids.push({x,z,r:6.6,top:y+32})
    switch(kind){
      case 'furnace':
        block(0,0,0,9,7.2,6,0x95433b)
        if(course.id==='coral'){
          for(const s of sides)block(s*5,.1,0,2.4,5,7,stone)
          block(0,7.2,2.6,10,.4,1.5,ink)
        }
        for(const s of [-1,0,1]){
          const h=s===0?22:15
          block(3*s,6,-1,2.7,h,2.7,0x974a34,.67,7)
          block(3*s,h+5,-1,2.3,1.3,2.3,ink,1,7)
          block(s*2.8,1,3.1,1.9,3,.3,0xff751d,.83)
        }
        break
      case 'crane':case 'mine':
        for(const s of sides)beam([s*3,0,0],[s,15,0],.5,trim)
        for(let j=0;j<4;j++)beam([j%2?2:-2,2+j*3,.4],[j%2?-2:2,5+j*3,.4],.26,ink)
        if(kind==='crane'){
          block(0,15,0,17,1,1.3,gold)
          block(-5,16,0,4,3,3,red)
          for(const s of sides)block(6+s,8,0,.12,7,.12,ink)
          block(6,6,0,4,2,2,blue)
        }else{
          block(0,15,0,6,2,4,red)
          block(0,3,0,4,5,4,ink)
          block(0,8,0,.18,7,.18,trim)
          for(const s of sides)block(s,4,2.1,.8,3,.2,gold)
        }
        break
      case 'radio':
        for(const s of sides)beam([3*s,0,0],[0,28,0],.32,red)
        for(let j=0;j<7;j++)beam([(-1)**j*(3-j*.4),4*j,.4],[(-1)**(j+1)*(2.6-j*.4),4*j+4,.4],.19,ivory)
        for(const j of [14,20,25])block(0,j,0,8,.4,.62,trim)
        ball(0,28,0,.8,red)
        break
      case 'ferry':
        block(0,-.14,0,9,2.41,3,blue,1.3)
        block(0,2.27,0,12,.5,4,ivory)
        block(0,2.77,0,9,3,3,ivory)
        block(0,4,1.54,8,1,.12,ink)
        block(-2,5.77,0,2,3,2,red)
        for(const s of sides){
          block(s*4,2.77,0,.26,1.5,3.6,red)
          block(s*4.85,1,0,.27,.35,3.8,ivory)
        }
        break
      case 'pier':
        for(const s of sides)for(const j of [-2,2])block(s*5,-y-.12,j,.48,3.12+y,.48,wood)
        for(let i=-4;i<=4;i++)block(i,1.6,0,.93,.11,5,0xb67a48)
        block(0,1,0,12,.6,5,wood)
        for(const s of sides)block(s*5,3,2,.6,.45,.6,ivory)
        break
      case 'buoy':
        block(0,0,0,5,3,5,red,.55,8);post(0,5.6,red);ball(0,6,0,1,gold)
        break
      case 'light':
        for(let i=0;i<5;i++)block(0,i*3,0,6-i*.55,3,6-i*.55,i%2?red:ivory,1,8)
        block(0,15,0,5,1,5,ink,1,8);block(0,16,0,4,3,4,trim,1,8)
        block(0,19,0,6,3,6,red,0,8)
        break
      case 'bell':case 'pavilion':case 'gate':
        for(const s of sides)block(s*4,0,0,1,10,1,red)
        block(0,7,0,11,.75,1,gold);block(0,10,0,14,1,2,red)
        if(kind!=='gate')roof(11,ink)
        if(kind==='pavilion'){
          for(const s of sides){
            block(s*4,0,-3,1,10,1,red)
            block(s*3,5.8,1,1.1,1.7,1.1,gold,.85,6)
          }
          block(0,1,0,9,.5,7,wood)
          if(course.id==='monsoon'){
            block(0,14,0,4,6,4,gold,0,8)
            block(0,1.5,0,3,3,3,stone)
            ball(0,5,0,1.1,gold)
          }
        }
        if(kind==='bell'){
          block(0,5.7,0,.28,4.3,.28,ink)
          block(0,3,0,5,3.4,5,gold,.51,8)
          ball(0,2.8,0,.65,ink)
        }
        break
      case 'chapel':
        block(0,0,0,10,7,6,ivory)
        roof(7,red)
        block(0,.35,3.07,4,5,.2,wood)
        block(0,6,0,4,7,4,ivory);block(0,13,0,5,9,5,blue,0)
        block(0,20,0,.28,5,.28,gold);block(0,24,0,2.6,.3,.3,gold)
        break
      case 'rocket':
        block(0,0,0,4,16,4,ivory,1,8);block(0,16,0,4,6,4,red,0,8)
        for(const s of sides)tri(p(0,1,0),p(s*5,0,0),p(0,10,0),red)
        ball(0,12,1.8,1,blue)
        break
      case 'dish':case 'turbine':
        post(0,11,ink)
        if(kind==='turbine'){
          for(let j=0;j<3;j++){
            const a=j*2*PI/3
            tri(p(0,10,1),p(6*cos(a),10+6*sin(a),1),p(4*cos(a+.44),10+4*sin(a+.44),1),ivory)
          }
          ball(0,10,1,.81,trim)
        }else{
          block(0,10,0,1,4,1,ivory,11,10)
          block(0,14,0,.24,2.8,.24,trim);ball(0,17,0,.6,red)
        }
        break
      default:throw Error('Unknown landmark '+kind)
    }
  }
  const drive:DriveSurface=(pose,u,v)=>{
    const a=u/100,b=v/100
    for(const o of solids)if(pose[13]/100<o.top && (a-o.x)**2+(b-o.z)**2<o.r**2)return
    return surface(pose,u,v)
  }
  return {vertices:new Float32Array(data),drive}
}
