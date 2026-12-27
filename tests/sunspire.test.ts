import test from 'node:test'
import assert from 'node:assert/strict'
import { buildSync } from 'esbuild'
import { sunspire, sunspireDrive } from '../src/game/sunspire.ts'

const {nodes,paths,turns,start}=sunspire
test('Sunspire has continuous routes, ordered forks and a way home from every junction',()=>{
  const reach=(a:string,reverse=false)=>{
    const seen=new Set([a])
    for(const n of seen)for(const [from,to] of Object.keys(paths!).map(key=>key.split('>'))){
      if(n===(reverse?to:from))seen.add(reverse?from:to)
    }
    return seen.size
  }
  assert.equal(reach(start),Object.keys(nodes).length)
  assert.equal(reach(start,true),Object.keys(nodes).length)
  let length=0
  for(const [key,p] of Object.entries(paths!)){
    const [from,to]=key.split('>')
    assert.ok(nodes[from][2].includes(to))
    assert.deepEqual(turns![key],nodes[to][2])
    for(const exit of turns![key])assert.deepEqual(p.at(-1),paths![to+'>'+exit][0])
    for(let i=1;i<p.length;i++){
      const [x,y,z]=p[i],prev=p[i-1]
      const d=Math.hypot(x-prev[0],z-prev[2])
      assert.ok(Math.abs(y-prev[1])/d<.55,key)
      length+=Math.hypot(d,y-prev[1])
      const level=sunspireDrive({13:y*100} as any,x*100,z*100)
      assert.ok(level!==undefined && Math.abs(level-y*100)<.01,key+' at '+i)
    }
  }
  for(const [name,[x,z,exits]] of Object.entries(nodes)){
    if(exits.length<2)continue
    const [a,b]=exits.map(id=>paths![name+'>'+id][5])
    assert.ok((a[0]-x)*(b[2]+z)>(a[2]+z)*(b[0]-x),name)
  }
  assert.ok(length>5000)
})

test('Sunspire static mesh fits its budget and leaves the seated path clear',async()=>{
  const bundle=buildSync({entryPoints:['src/render/sunspire.ts'],bundle:true,format:'esm',write:false})
  const {sunspireMesh}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
  const {vertices:data,drive}=sunspireMesh()
  assert.equal(drive({13:105},-11100,21300),undefined,'lighthouse blocks free drive')
  assert.ok(data.every(Number.isFinite))
  assert.ok(data.length/18<70000)
  // Bucket triangle bounds by metre grid to catch intersecting walls and props.
  const bins=new Map<number,number[]>()
  const cell=(x:number)=>Math.floor(x/5)
  for(let i=0;i<data.length;i+=18){
    const x=[data[i],data[i+6],data[i+12]],z=[data[i+2],data[i+8],data[i+14]]
    for(let a=cell(Math.min(...x));a<=cell(Math.max(...x));a++)
      for(let b=cell(Math.min(...z));b<=cell(Math.max(...z));b++){
        const k=a*1000+b
        if(!bins.has(k))bins.set(k,[])
        bins.get(k)!.push(i)
      }
  }
  for(const [key,p] of Object.entries(paths!)) for(const [x,y,z] of p){
    assert.ok(drive({13:y*100},x*100,z*100)!==undefined,key+' blocked at '+[x,y,z])
    for(const i of bins.get(cell(x)*1000+cell(z))??[]){
      if(Math.max(data[i+1],data[i+7],data[i+13])<y-.5 || Math.min(data[i+1],data[i+7],data[i+13])>y+1)continue
      const dx=data[i+6]-data[i],dz=data[i+8]-data[i+2],ex=data[i+12]-data[i],ez=data[i+14]-data[i+2]
      const u=x-data[i],v=z-data[i+2],det=dx*ez-dz*ex
      if(!det)continue
      const a=(u*ez-v*ex)/det,b=(v*dx-u*dz)/det
      if(a<0||b<0||a+b>1)continue
      const level=data[i+1]*(1-a-b)+data[i+7]*a+data[i+13]*b
      assert.ok(level<y-.5||level>y+1,key+' at '+[x,y,z]+' obstruction at '+level)
    }
  }
})

test('cell packing encloses quantized vertices and the sun map retains the high surface',async()=>{
  const {groupIsland,islandExtent,sunlightMap,shadowSize,sunX,sunZ}=await import('../src/render/solar.ts')
  const verts=[]
  for(const y of [11,4])for(const [x,z] of [[-4,-4],[4,-4],[0,4]])
    verts.push(x-y*sunX,y,z-y*sunZ,1,.5,.25)
  const data=new Float32Array(verts)
  const {groups,buffer}=groupIsland(data)
  assert.equal(buffer.byteLength,data.byteLength/2)
  const packed=new Int16Array(buffer)
  let count=0
  for(const {start,end,min,max} of groups){
    assert.equal(start,count)
    assert.equal((end-start)%3,0)
    for(let i=start;i<end;i++)for(let axis=0;axis<3;axis++){
      const value=packed[i*6+axis]*islandExtent[axis]/32767
      assert.ok(value>=min[axis]&&value<=max[axis])
    }
    count=end
  }
  assert.equal(count,6)
  const depth=sunlightMap(data)
  assert.equal(depth[(shadowSize+1)*shadowSize/2],22)
  assert.equal(depth[0],0)
})

test('indexed island geometry preserves the packed triangle stream and hard color seams',async()=>{
  const {indexIsland,packIsland}=await import('../src/render/solar.ts')
  const a=[1,0,2,1,0,0],b=[0,1,2,0,1,0],c=[3,4,5,0,0,1],seam=[1,0,2,0,1,0]
  const original=packIsland(new Float32Array([...a,...b,...c,...seam,...c,...b]))
  const {vertices,indices}=indexIsland(original.slice(0))
  assert.equal(vertices.byteLength,4*12)
  const decoded=new Uint8Array(original.byteLength)
  new Uint32Array(indices).forEach((id,i)=>decoded.set(new Uint8Array(vertices,id*12,12),i*12))
  assert.deepEqual(decoded,new Uint8Array(original))
})
