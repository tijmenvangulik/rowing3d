// Orthographic projection along the afternoon sun. The stored value is the
// highest point above sea level along a ray, in half metres. Static geometry
// only needs to be rasterized once, regardless of eye count or refresh rate.
export const shadowSize=1536
export const sunX=.64,sunZ=1.12,span=840
export function sunlightMap(vertices:Float32Array) {
  const depth=new Uint8Array(shadowSize*shadowSize)
  const scale=shadowSize/span,mid=(shadowSize-1)*.5
  for(let i=0;i<vertices.length;i+=18) {
    const a=vertices[i+1],b=vertices[i+7],c=vertices[i+13]
    if(Math.max(a,b,c)<.5)continue
    const x=mid+(vertices[i]+sunX*a)*scale,z=mid+(vertices[i+2]+sunZ*a)*scale
    const u=mid+(vertices[i+6]+sunX*b)*scale,v=mid+(vertices[i+8]+sunZ*b)*scale
    const s=mid+(vertices[i+12]+sunX*c)*scale,t=mid+(vertices[i+14]+sunZ*c)*scale
    const dx=u-x,dz=v-z,ex=s-x,ez=t-z,det=dx*ez-dz*ex
    if(Math.abs(det)<1e-6)continue
    const left=Math.max(0,Math.ceil(Math.min(x,u,s))),right=Math.min(shadowSize-1,Math.max(x,u,s))
    const top=Math.max(0,Math.ceil(Math.min(z,v,t))),bottom=Math.min(shadowSize-1,Math.max(z,v,t))
    for(let row=top;row<=bottom;row++)for(let col=left;col<=right;col++){
      const p=((col-x)*ez-(row-z)*ex)/det,q=((row-z)*dx-(col-x)*dz)/det
      if(p<0||q<0||p+q>1)continue
      const k=row*shadowSize+col
      depth[k]=Math.max(depth[k],Math.min(255,Math.round(2*(a+p*(b-a)+q*(c-a)))))
    }
  }
  return depth
}

// Keep the same 12-byte vertex. Heights need 4.9 mm steps for road detail.
export const islandExtent=[400,160,400] as const
const packedHeight=(y:number)=>Math.round(y*32767/islandExtent[1])
export const islandScale='vec3('+islandExtent.map(n=>n.toFixed(1)).join(',')+')'

// XYZ to signed shorts and RGB to bytes. The final component identifies
// ground materials without another buffer, texture or draw call.
export function packIsland(vertices:Float32Array) {
  const buffer=new ArrayBuffer(vertices.length*2)
  const positions=new Int16Array(buffer),colors=new Uint8ClampedArray(buffer)
  for(let i=0;i<vertices.length;i+=6) {
    const r=vertices[i+3]*255,g=vertices[i+4]*255,b=vertices[i+5]*255
    for(let j=0;j<3;j++){
      const value=vertices[i+j]
      if(Math.abs(value)>islandExtent[j]) throw Error('Island vertex outside packed range on axis '+j)
      positions[i+j]=Math.round(value*32767/islandExtent[j])
    }
    colors[i*2+8]=r
    colors[i*2+9]=g
    colors[i*2+10]=b
    const rgb=(Math.round(r)<<16)|(Math.round(g)<<8)|Math.round(b)
    colors[i*2+11]=rgb===0x284577||rgb===0x543968||rgb===0x236175?32:
      rgb===0xffdf99?16:rgb===0xf3c480?64:rgb===0xd79c67?128:rgb===0xdba265?192:
      rgb===0x279cb9?255:rgb===0x87ebff||rgb===0x41bfed?224:0
  }
  return buffer
}

// Walk successive rows in opposing directions so neighboring visible cells
// can share a draw. Bounds use every vertex, including overhanging triangles.
export function groupIsland(vertices:Float32Array) {
  const cells=Array.from({length:401},()=>[] as number[])
  const bin=(x:number)=>Math.max(0,Math.min(19,Math.floor(x/40)+10))
  for(let i=0;i<vertices.length;i+=18) {
    // The reflection pass mirrors the same mesh across y=0. A face that
    // rounds entirely onto that plane would compete with its own reflection.
    if(!packedHeight(vertices[i+1]) && !packedHeight(vertices[i+7]) && !packedHeight(vertices[i+13]))continue
    // Keep long spans from pulling whole neighborhoods into the frustum.
    const x=vertices[i],z=vertices[i+2],u=vertices[i+6],v=vertices[i+8],a=vertices[i+12],b=vertices[i+14]
    const col=bin((x+u+a)/3),row=bin((z+v+b)/3)
    const long=Math.max(x,u,a)-Math.min(x,u,a)>40 || Math.max(z,v,b)-Math.min(z,v,b)>40
    cells[long?400:row*20+(row%2?19-col:col)].push(i)
  }
  const sorted=new Float32Array(vertices.length)
  const groups=[]
  let cursor=0
  for(const cell of cells) {
    if(!cell.length)continue
    const start=cursor/6,min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
    for(const i of cell) for(let j=0;j<18;j++){
      const n=vertices[i+j],axis=j%6
      sorted[cursor++]=n
      if(axis<3) {
        min[axis]=Math.min(min[axis],n-.01)
        max[axis]=Math.max(max[axis],n+.01)
      }
    }
    groups.push({start,end:cursor/6,min,max})
  }
  return {buffer:packIsland(sorted.subarray(0,cursor)),groups}
}

// Index exact packed vertices. Adjacent triangles can reuse transformed
// vertices, but hard color seams and material boundaries stay distinct.
export function indexIsland(buffer:ArrayBuffer) {
  const words=new Uint32Array(buffer)
  const count=words.length/3
  const indices=new Uint32Array(count)
  const slots=new Uint32Array(2**Math.ceil(Math.log2(Math.max(2,count*2))))
  const mask=slots.length-1
  let size=0
  for(let i=0;i<count;i++){
    const x=words[i*3],y=words[i*3+1],z=words[i*3+2]
    let hash=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791)
    hash=(hash^(hash>>>16))&mask
    while(slots[hash]){
      const k=(slots[hash]-1)*3
      if(words[k]===x && words[k+1]===y && words[k+2]===z)break
      hash=(hash+1)&mask
    }
    if(!slots[hash]){
      words[size*3]=x
      words[size*3+1]=y
      words[size*3+2]=z
      slots[hash]=++size
    }
    indices[i]=slots[hash]-1
  }
  return {vertices:buffer.slice(0,size*12),indices:indices.buffer}
}
