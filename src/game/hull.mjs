import { survey } from './survey.mjs'
import { quakeMesh } from './quakeMesh.mjs'
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function hull(view) {
  const b={
    readInt32LE:i=>view.getInt32(i,true),
    readInt16LE:i=>view.getInt16(i,true),
    readFloatLE:i=>view.getFloat32(i,true),
  }
  if(b.readInt32LE(0)!==29) throw Error('Expected BSP29')
  const offset=i=>b.readInt32LE(4+i*8)
  const bsp=b
  const nodes=offset(9),planes=offset(1),head=b.readInt32LE(offset(14)+40)
  const entities=[...new TextDecoder('latin1').decode(new Uint8Array(view.buffer,view.byteOffset+offset(0),b.readInt32LE(8))).matchAll(/\{([^}]+)\}/g)]
    .map(m=>Object.fromEntries([...m[1].matchAll(/"([^"]+)"\s*"([^"]*)"/g)].map(p=>p.slice(1))))
  const spawns=entities.filter(e=>e.origin&&/^info_player/.test(e.classname))
  spawns.sort((a,b)=>Number(b.classname==='info_player_start')-Number(a.classname==='info_player_start'))
  function clear([x,y,z]) {
    let node=head
    for(let n=0;node>=0&&n<256;n++) {
      const o=nodes+8*node,p=planes+20*b.readInt32LE(o)
      const front=x*b.readFloatLE(p)+y*b.readFloatLE(p+4)+z*b.readFloatLE(p+8)>=b.readFloatLE(p+12)
      node=b.readInt16LE(o+(front?4:6))
    }
    return node===-1||node===-3
  }
  // Split at each crossed plane so even thin walls between samples are checked.
  function line(a,b,node=head) {
    while(node>=0) {
      const o=nodes+8*node,p=planes+20*bsp.readInt32LE(o)
      const x=bsp.readFloatLE(p),y=bsp.readFloatLE(p+4),z=bsp.readFloatLE(p+8),d=bsp.readFloatLE(p+12)
      const f=x*a[0]+y*a[1]+z*a[2]-d,g=x*b[0]+y*b[1]+z*b[2]-d
      const side=f>=0?4:6
      if((f>=0)!==(g>=0)) {
        const split=mix(a,b,f/(f-g))
        return line(a,split,bsp.readInt16LE(o+side)) && line(split,b,bsp.readInt16LE(o+10-side))
      }
      node=bsp.readInt16LE(o+side)
    }
    return node===-1||node===-3
  }
  // Intersect a vertical ray with every clip plane in order, keeping stacked spaces separate.
  function column(x,y) {
    const spans=[]
    function walk(node,lo,hi) {
      if(node<0) {
        if(node===-1||node===-3) {
          if(spans.at(-1)?.[1]===lo) spans.at(-1)[1]=hi
          else spans.push([lo,hi])
        }
        return
      }
      const o=nodes+8*node, p=planes+20*b.readInt32LE(o)
      const d=b.readFloatLE(p+12)-x*b.readFloatLE(p)-y*b.readFloatLE(p+4)
      const nz=b.readFloatLE(p+8)
      const front=b.readInt16LE(o+4), back=b.readInt16LE(o+6)
      if(!nz) return walk(d<=0?front:back,lo,hi)
      const z=d/nz
      if(lo<z) walk(nz>0?back:front,lo,Math.min(z,hi))
      if(z<hi) walk(nz>0?front:back,Math.max(z,lo),hi)
    }
    walk(head,-32768,32768)
    return spans.map(pair=>pair.map(v=>+v.toFixed(2)))
  }
  let mesh
  const surfaces=(x,y)=>(mesh??=quakeMesh(view)).surfaces(x,y)
  const visible=(a,b)=>(mesh??=quakeMesh(view)).line(a,b)
  const texel=hit=>(mesh??=quakeMesh(view)).texel(hit)
  const bounds=Array.from({length:6},(_,i)=>b.readFloatLE(offset(14)+4*i))
  const starts=spawns.map(e=>[...e.origin.trim().split(/\s+/).map(Number),Number(e.angle)||0])
  // The viewer draws movable brush models in their resting positions.
  // The world hull has no such faces, so check them separately.
  function blockers(paths) {
    mesh??=quakeMesh(view)
    const tracks=Object.values(paths).map(path=>path.map(([x,y,z])=>[-z*32,-x*32,y*32]))
    const blocked=[]
    // Check the width of the seat as well as the centre. Double doors
    // need both leaves open even if the line clips just one of them.
    function crosses(brush,a,b){
      const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
      const side=(p,d)=>[p[0]-d*Math.sin(angle),p[1]+d*Math.cos(angle),p[2]]
      const above=p=>[p[0],p[1],p[2]+10]
      return !brush.line(a,b)||!brush.line(above(a),above(b))||
        [-12,12].some(d=>!brush.line(side(a,d),side(b,d)))
    }
    for(const {classname,model} of entities){
      if(!/^func_(door|plat|train)$/.test(classname)||!/^\*\d+$/.test(model)) continue
      const index=Number(model.slice(1))
      if(!index || index*64>=b.readInt32LE(8+14*8)) continue
      const brush=survey(mesh.triangles(index))
      if(tracks.some(path=>path.some((point,i)=>i>0&&crosses(brush,path[i-1],point)))) blocked.push(index)
    }
    return blocked
  }
  return {blockers,clear,line,column,surfaces,visible,texel,starts,bounds,spawns:spawns.map(e=>e.origin.trim().split(/\s+/).map(Number)),
    landmarks:entities.filter(e=>e.origin&&/^(weapon_|item_|info_|path_)/.test(e.classname))
       .map(e=>[e.classname,e.origin])}
}
