// Find differently shaded, coplanar triangle pairs after GPU vertex packing.
// This includes hidden faces. Inspect the reported locations before editing.
import {buildSync} from 'esbuild'
const bundle=buildSync({stdin:{resolveDir:process.cwd(),contents:`
  import {sunspireMesh} from './src/render/sunspire'
  import {coralMesh} from './src/render/coral'
  import {fjordMesh} from './src/render/aurora'
  import {regionalWorlds} from './src/render/regions'
  export {groupIsland,islandExtent,packIsland} from './src/render/solar'
  export const meshes={Sunspire:sunspireMesh,CoralBay:coralMesh,Aurora:fjordMesh,
    ...Object.fromEntries(regionalWorlds.map(w=>[w.course.id,w.mesh]))}
`},bundle:true,format:'esm',write:false})
const {meshes,groupIsland,islandExtent,packIsland}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))

function gcd(a,b){return b?gcd(b,a%b):a}
const sub=(a,b)=>a.map((x,i)=>x-b[i])
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0)

// Both projected triangles wind counterclockwise. Shared edges are fine.
function separated(a,b){
  return a.some(([x,y],i)=>{
    const [u,v]=a[(i+1)%3]
    return b.every(([s,t])=>(u-x)*(t-y)<=(v-y)*(s-x))
  })
}
export function inspect(buffer){
  const xyz=new Int16Array(buffer),rgba=new Uint32Array(buffer)
  const planes=new Map(),hits=[]
  for(let i=0;i<xyz.length;i+=18){
    const points=[i,i+6,i+12].map(j=>Array.from(xyz.subarray(j,j+3)))
    const [a,b,c]=points
    const n=cross(sub(b,a),sub(c,a))
    // Reduce the integer normal to a canonical plane key, independent of
    // triangle winding. Only compare triangles on the same packed plane.
    const divisor=Math.abs(n.reduce(gcd))
    if(!divisor)continue
    if(!a[1] && !b[1] && !c[1]){
      hits.push({triangles:[i/18,'reflection'],vertex:[a[0]*islandExtent[0]/32767,0,a[2]*islandExtent[2]/32767]})
    }
    const axis=n.findIndex(x=>x!==0)
    const normal=n.map(x=>x*Math.sign(n[axis])/divisor)
    const key=[...normal,dot(normal,a)].join(',')
    const p=points.map(v=>[v[(axis+1)%3],v[(axis+2)%3]])
    if(n[axis]<0)p.reverse()
    const color=rgba[i/2+2]
    const left=Math.min(...p.map(v=>v[0])),right=Math.max(...p.map(v=>v[0]))
    if(!planes.has(key))planes.set(key,[])
    planes.get(key).push({left,right,p,color,i})
  }
  for(const group of planes.values()){
    if(group.length<2)continue
    group.sort((a,b)=>a.left-b.left)
    for(let j=0;j<group.length;j++){
      const a=group[j]
      for(let k=j+1;k<group.length && group[k].left<a.right;k++){
        const b=group[k]
        if(a.color===b.color || separated(a.p,b.p) || separated(b.p,a.p))continue
        const at=Array.from(xyz.subarray(a.i,a.i+3),(x,j)=>(x*islandExtent[j]/32767).toFixed(2))
        hits.push({triangles:[a.i/18,b.i/18],vertex:at})
      }
    }
  }
  return hits
}
export {meshes,groupIsland,packIsland}

if(import.meta.main)for(const [name,mesh] of Object.entries(meshes)){
  const hits=inspect(groupIsland(mesh().vertices).buffer)
  console.log(name,hits.length,'pairs')
  if(hits.length)process.exitCode=1
  if(process.argv.includes('--details'))for(const h of hits)console.log(h.triangles.join('/'),h.vertex.join(','))
}
