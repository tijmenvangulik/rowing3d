// Orthographic survey of the same opaque room triangles used by lakeTerrain.
// Keep a depth buffer below a movable ceiling for stacked floors and tunnels.
export function survey(rooms,units) {
  const faces=[]
  for(const {mesh} of rooms) {
    const r=mesh.opaque
    if(!r) continue
    const xyz=r.vatrChunk.position.createTypedArray(Float32Array)
    for(const {sepdIdx,matsIdx} of r.meshs) {
      const {position,texCoord0:u,prms}=r.sepds[sepdIdx]
      const uv=r.vatrChunk.texCoord0?.createTypedArray(u.dataType===5126?Float32Array:Int16Array)
      const texture=r.textures[r.materials[matsIdx].textureBindings[0]?.textureIdx]?.levels[0]
      function vertex(i) {
        const k=position.start/4+i*3,l=uv?u.start/uv.BYTES_PER_ELEMENT+i*2:0
        return [xyz[k]/units,xyz[k+2]/units,xyz[k+1]/units,uv?uv[l]*u.scale:0,uv?uv[l+1]*u.scale:0]
      }
      for(const {prm} of prms) {
        const ix=r.indexBuffer.createTypedArray(prm.indexType===5123?Uint16Array:Uint8Array,prm.offset,prm.count)
        for(let i=0;i<ix.length;i+=3) {
          const a=vertex(ix[i]),b=vertex(ix[i+1]),c=vertex(ix[i+2])
          const d=b.map((v,j)=>v-a[j]),e=c.map((v,j)=>v-a[j])
          const det=d[0]*e[1]-d[1]*e[0]
          if(det<-.00001) faces.push({a,b,c,d,e,det,texture})
        }
      }
    }
  }
  return (ctx,scale,left,top,ceiling)=>{
    const {width:w,height:h}=ctx.canvas
    const image=ctx.createImageData(w,h),depth=new Float32Array(w*h).fill(-Infinity)
    for(const {a,b,c,d,e,det,texture} of faces) {
      const start=(i,o)=>Math.max(0,Math.ceil(Math.min(a[i],b[i],c[i])*scale+o))
      const end=(i,o)=>Math.min((i?h:w)-1,Math.floor(Math.max(a[i],b[i],c[i])*scale+o))
      const x0=start(0,left),x1=end(0,left),y1=end(1,top)
      for(let y=start(1,top);y<=y1;y++) for(let x=x0;x<=x1;x++) {
        const u=(x-left)/scale-a[0],v=(y-top)/scale-a[1]
        const f=(u*e[1]-v*e[0])/det,g=(v*d[0]-u*d[1])/det
        if(f<0||g<0||f+g>1) continue
        const value=i=>a[i]+f*d[i]+g*e[i]
        const height=value(2),index=y*w+x
        if(height>ceiling||height<=depth[index]) continue
        const wrap=t=>t-Math.floor(t)
        const {pixels,width,height:H}=texture??{}
        const offset=4*((H-1-Math.floor(wrap(value(4))*H))*width+Math.floor(wrap(value(3))*width))
        if(pixels && pixels[offset+3]<128) continue
        depth[index]=height
        for(let i=0;i<3;i++) image.data[index*4+i]=pixels?.[offset+i]??90
        image.data[index*4+3]=255
      }
    }
    ctx.putImageData(image,0,0)
  }
}
