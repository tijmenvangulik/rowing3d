import {routeCamera} from './route-camera.mjs'

// Sample the actual ribbon, including grade, in the perspective camera.
// Leave a margin at the edges so neighbouring photographs overlap.
export function coverage(win){
  const v=win.reviewPilot.voyage, terrain=win.reviewTerrain
  const {show,drop}=routeCamera(win)
  const scale=v.course.units??100
  const projection=win.main.viewer.camera.projectionMatrix
  const fx=projection[0],fy=projection[5]
  const pos=([x,y,z])=>[-z*scale,-x*scale,y*scale]
  const limit=terrain?16:v.course.units?26:52
  const trails=[]
  for(const {key,track} of v.trails){
    const count=Math.ceil(track.length/(limit/50))
    const points=Array.from({length:count+1},(_,i)=>Array.from(track.at(track.length*i/count)))
    const shots=[]
    function candidate(first,variant){
      const fraction=first/count
      const {camera,heading,pitch}=show(key,fraction,variant)
      const origin=pos(camera)
      const s=Math.sin(heading),c=Math.cos(heading),u=Math.sin(pitch),w=Math.cos(pitch)
      function visible(i){
        const [x,y,z]=points[i]
        const dx=x-camera[0],dz=z-camera[2],dy=y-drop-camera[1]
        const f=-dx*s-dz*c,depth=f*w+dy*u
        if(Math.abs((dx*c-dz*s)*fx)>depth*.91||Math.abs((dy*w-f*u)*fy)>depth*.97)return false
        if(!terrain)return true
        const target=pos([x,y-drop,z])
        return terrain.visible?terrain.visible(origin,target):terrain.line(origin,target)
      }
      if(!visible(first))return
      let end=first,start=first
      while(end<count&&end-first<50&&visible(end+1))end++
      while(start>0&&visible(start-1))start--
      return {fraction,camera,heading,pitch,start,end,drop,variant}
    }
    // At a bend or obstruction, try closer, lower and higher viewpoints
    // behind the rider. Keep a single shot with the longest continuous run.
    for(let first=0;first<count;){
      const last=shots.at(-1)?.end??0
      let best=candidate(first,0)
      if(terrain&&(!best||best.end<Math.min(count,last+12))){
        for(let variant=1;variant<=6;variant++){
          const alt=candidate(first,variant)
          if(alt&&(!best||alt.end>best.end))best=alt
        }
      }
      if(!best||best.end<=last){first++;continue}
      if(shots.length&&best.start<=shots.at(-1).start)shots.pop()
      shots.push(best)
      first=best.end===count?count:Math.max(first+1,best.end-2)
    }
    // An entirely obscured path still needs a photo and a visible gap.
    if(!shots.length)shots.push({...show(key,0),fraction:0,start:0,end:0,variant:0,drop})
    trails.push({key,length:track.length,points,shots})
  }
  return {fx,fy,trails,show}
}
