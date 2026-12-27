// Runs inside the scout frame. Positions, camera offsets and steps are in metres.
export function routeCamera(win) {
  const pilot=win.reviewPilot,v=pilot.voyage,course=v.course
  const units=course.units??100,scale=course.units?32:100
  const terrain=win.reviewTerrain
  const open=course.scene.startsWith('Stillwater/')
  const narrow=!!terrain
  const drop=terrain ? .35 : .75
  const color=(r,g,b)=>({r,g,b,a:1})
  const white=color(1,1,1),gold=color(1,.56,.12),blue=color(.2,.86,1),green=color(.08,1,.6)
  const red=color(1,.19,.09),navy=color(.04,.13,.21),cream=color(1,.87,.55)
  const solid={flags:0},cache=new Map()
  function ribbon(track,width) {
    const pieces=[]
    let prev
    const p=track.points
    for(let i=0;i<p.length;i++){
      const a=p[i-1]??p[i],b=p[i+1]??p[i]
      const t=Math.atan2(b[2]-a[2],b[0]-a[0])
      const [x,y,z]=p[i]
      const pair=[-width,width].map(w=>[(x+w*Math.sin(t))*units,(y-drop)*units,(z-w*Math.cos(t))*units])
      if(prev)pieces.push([prev[0],prev[1],pair[0],x,z],[pair[0],prev[1],pair[1],x,z])
      prev=pair
    }
    return pieces
  }
  let eye,yaw,markerScale
  pilot.review=draw=>{
    const tri=(a,b,c,tint)=>draw.drawTriSolidP(a,b,c,tint,solid)
    for(const trail of v.trails){
      const current=trail.key===v.from+'>'+v.to||trail.key===v.to+'>'+v.from
      const tint=current?white:course.portals?.[trail.to]?blue:gold
      const id=trail.key+current
      if(!cache.has(id))cache.set(id,ribbon(trail.track,(current?.105:.06)*(open?1.8:1)))
      for(const [a,b,c,x,z] of cache.get(id)){
        if(Math.abs(x-eye[0])<85 && Math.abs(z-eye[2])<85)tri(a,b,c,tint)
      }
    }
    if(!course.portals?.[v.to])for(const exit of v.exits){
      const t=v.tracks.get(v.to+'>'+exit),d=Math.min(t.length*.5,open?6:2)
      const [x,y,z]=t.at(d),a=t.at(d-.3),b=t.at(d+.3)
      const h=Math.atan2(b[2]-a[2],b[0]-a[0]),size=open?1:.48
      const point=(u,w)=>[(x+size*(u*Math.cos(h)-w*Math.sin(h)))*units,(y-.64)*units,(z+size*(u*Math.sin(h)+w*Math.cos(h)))*units]
      const tip=point(1,0),l=point(-1,-.82),r=point(-1,.82)
      tri(tip,l,r,green);tri(tip,r,l,green)
    }
    // A narrow shell at the actual seated position makes lateral clearance
    // and the direction of travel visible without covering the next bend.
    const local=(x,y,z)=>[(eye[0]+x*Math.cos(yaw)-z*Math.sin(yaw))*units,(eye[1]+y)*units,(eye[2]-x*Math.sin(yaw)-z*Math.cos(yaw))*units]
    // Keep the marker small when the camera backs into a wall.
    const p=(x,y,z)=>local(x*markerScale,y*markerScale,z*markerScale)
    const bow=p(0,-.76,1.15),l=p(-.34,-.68,-.54),r=p(.34,-.68,-.54)
    tri(bow,l,r,red);tri(bow,r,l,red)
    const ring=(x,y,z,rx,rz)=>Array.from({length:10},(_,i)=>p(x+rx*Math.cos(i*Math.PI/5),y,z+rz*Math.sin(i*Math.PI/5)))
    function band(bottom,top,c){
      for(let i=0;i<10;i++){
        const j=(i+1)%10
        tri(bottom[i],top[i],top[j],c);tri(bottom[i],top[j],bottom[j],c)
      }
    }
    const shoulders=ring(0,-.25,0,.245,.145)
    band(ring(0,-.71,-.05,.17,.15),shoulders,navy)
    band(shoulders,ring(0,-.16,0,.09,.09),red)
    const head=ring(0,.02,0,.115,.13)
    band(ring(0,-.17,0,.08,.09),head,cream)
    band(head,ring(0,.135,0,0,0),red)
  }
  function show(key,fraction,variant=0){
    v.place(key,Math.min(.99999,Math.max(0,fraction)))
    const m=v.matrix()
    pilot.trails=true
    eye=[m[12]/units,m[13]/units,m[14]/units]
    yaw=Math.atan2(m[8],m[10])
    const pos=([x,y,z])=>[-z*units,-x*units,y*units]
    const start=pos(eye)
    const [length,lift]=[[open?6:narrow?3.4:4.2,.6],[2,.24],[2.5,1.25],[1.35,.75],[4.2,.28],[1,2.2],[1.6,.06]][variant]
    let camera,back=length
    for(;back>.4;back-=.2){
      const at=d=>[eye[0]+back*Math.sin(yaw)*d,
        eye[1]+back*lift*d,eye[2]+back*Math.cos(yaw)*d]
      camera=at(1)
      if(!terrain||back<=.6)break
      const end=pos(at(1+.23/back))
      if(terrain.visible?terrain.visible(start,end):terrain.line(start,end))break
    }
    markerScale=Math.min(1,back/2.6)
    const pitch=-Math.atan2(camera[1]-eye[1]+.38,back*1.65)
    win.scout([-camera[2]*scale,-camera[0]*scale,camera[1]*scale,yaw*180/Math.PI,pitch*180/Math.PI])
    return {camera,heading:yaw,pitch}
  }
  return {show,drop}
}
