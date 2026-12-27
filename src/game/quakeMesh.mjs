// Decode static world geometry and the texture coordinates used by the viewer.
import { survey } from './survey.mjs'
export function quakeMesh(view) {
  const int=i=>view.getInt32(i,true),short=i=>view.getUint16(i,true)
  const float=i=>view.getFloat32(i,true),offset=i=>int(4+8*i)
  const textures=Array.from({length:int(offset(2))},(_,index)=>{
    const start=offset(2)+int(offset(2)+4+4*index)
    if(start<offset(2)) return null
    const width=int(start+16),height=int(start+20)
    if(!int(start+24)) return null
    const pixels=new Uint8Array(view.buffer,view.byteOffset+start+int(start+24),width*height)
    return (u,v)=>pixels[((Math.floor(v)%height+height)%height)*width+(Math.floor(u)%width+width)%width]
  })
  function* triangles(index=0) {
    const model=offset(14)+index*64,first=int(model+56),count=int(model+60)
    for(let i=first;i<first+count;i++) {
      const face=offset(7)+20*i,info=offset(6)+40*short(face+10)
      const normal=float(offset(1)+20*short(face)+8)*(short(face+2)?-1:1)
      const vertices=[]
      for(let j=0;j<short(face+8);j++) {
        const edge=int(offset(13)+4*(int(face+4)+j))
        const p=offset(3)+12*short(offset(12)+4*Math.abs(edge)+(edge<0?2:0))
        const x=float(p),y=float(p+4),z=float(p+8)
        const uv=k=>x*float(k)+y*float(k+4)+z*float(k+8)+float(k+12)
        vertices.push([x,y,z,uv(info),uv(info+16)])
      }
      for(let j=2;j<vertices.length;j++) {
        const a=vertices[0],b=vertices[j-1],c=vertices[j]
        const cross=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        yield {vertices:cross*normal<0?[a,c,b]:[a,b,c],texture:int(info+32)}
      }
    }
  }
  return {...survey(triangles()),triangles,texel:hit=>textures[hit.texture]?.(hit.u,hit.v)}
}
