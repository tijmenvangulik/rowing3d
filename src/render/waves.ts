// Wave slopes are periodic in both directions. Integer wave vectors let the
// texture repeat without seams. Store the crest height in blue for foam.
export const waveSize=256
export function waveLevels() {
  const size=waveSize
  const field=new Float32Array(size*size*3)
  const circle=Float32Array.from({length:size},(_,i)=>Math.sin(2*Math.PI*i/size))
  for(let i=0;i<36;i++){
    const angle=i*2.399963
    const scale=2+i*i*.035
    const u=Math.round(scale*Math.cos(angle)),v=Math.round(scale*Math.sin(angle)*1.6)
    const amplitude=.105/Math.sqrt(1+scale*.08)
    const x=u/scale*amplitude,z=v/scale*amplitude
    for(let row=0;row<size;row++)for(let col=0;col<size;col++) {
      const phase=(row*v+col*u+i*97)&255,k=(row*size+col)*3
      field[k]+=x*circle[phase]
      field[k+1]+=z*circle[phase]
      field[k+2]+=amplitude*circle[(phase+64)&255]*3/Math.sqrt(scale)
    }
  }
  const pixels=new Uint8ClampedArray(size*size*4)
  for(let i=0;i<size*size;i++){
    pixels[i*4]=128+field[i*3]*128
    pixels[i*4+1]=128+field[i*3+1]*128
    pixels[i*4+2]=128+field[i*3+2]*105
    pixels[i*4+3]=255
  }
  const levels=[new Uint8Array(pixels.buffer)]
  for(let w=size;w>1;w/=2) {
    const a=levels.at(-1)!,b=new Uint8Array(w*w)
    for(let y=0;y<w/2;y++)for(let x=0;x<w/2;x++)for(let c=0;c<4;c++){
      const i=8*(y*w+x)+c
      b[4*(y*w/2+x)+c]=(a[i]+a[i+4]+a[i+w*4]+a[i+w*4+4]+2)>>2
    }
    levels.push(b)
  }
  return levels
}

export type WaterBounds={x:number,z:number,span:number,size:number}
// Trace the waterline, then propagate distance in two sweeps. Piers and
// projecting canopies above the water do not create false beaches.
export function shoreDistances(vertices:Float32Array,bounds:WaterBounds) {
  const {size:n,span,x,z}=bounds
  const scale=n/span
  const data=new Uint8Array(n*n).fill(255)
  for(let i=0;i<vertices.length;i+=18)for(let j=i;j<i+18;j+=6) {
    const k=j===i+12?i:j+6
    if(vertices[j+1]>.04 || vertices[k+1]>.04)continue
    const u=(vertices[j]-x)*scale+n/2,v=(vertices[j+2]-z)*scale+n/2
    const dx=(vertices[k]-vertices[j])*scale,dz=(vertices[k+2]-vertices[j+2])*scale
    const steps=Math.max(1,Math.ceil(1.5*Math.max(Math.abs(dx),Math.abs(dz))))
    for(let t=0;t<=steps;t++){
      const a=Math.floor(u+dx*t/steps),b=Math.floor(v+dz*t/steps)
      if(a>=0&&b>=0&&a<n&&b<n)data[b*n+a]=0
    }
  }
  // Values encode distances up to 16 m. Clamp at the texture border.
  const step=Math.round(255/(scale*16)),diagonal=Math.round(Math.SQRT2*step)
  for(const s of [1,-1]) {
    for(let row=1;row<n-1;row++)for(let col=1;col<n-1;col++){
      const k=s>0?row*n+col:n*n-1-row*n-col,prev=k-s*n
      data[k]=Math.min(data[k],data[k-s]+step,data[prev]+step,data[prev-1]+diagonal,data[prev+1]+diagonal)
    }
  }
  return data
}

// Sample once per scene timestamp, so the second eye sees the same wake.
// A launch, teleport or switch from free drive must not throw a bow wave.
export class Wake {
  private time=-1
  private x=0
  private z=0
  private speed=0
  update(time:number,x:number,z:number) {
    if(time===this.time)return this.speed
    const dt=(time-this.time)*.001
    const next=Math.hypot(x-this.x,z-this.z)/dt
    if(this.time<0||dt<=0||dt>.5||next>18)this.speed=0
    else this.speed+=(next-this.speed)*(1-Math.exp(-dt*5))
    this.time=time
    this.x=x
    this.z=z
    return this.speed
  }
}
