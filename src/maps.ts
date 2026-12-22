import { QuakeSceneDesc, sceneGroup as original } from './noclip/Quake/Scenes_Quake'
import type { SceneGroup } from './noclip/SceneBase'
import { loadChart } from './render/chart'
import { Exploration } from './game/exploration'
import { Voyage, type Course } from './game/course'

declare const __LOCAL_BSP__: string[]
export const canals:SceneGroup={ id:'Canals',name:'Quake • Original canals',sceneDescs:[
  new QuakeSceneDesc('ember','Ember Aqueduct'), new QuakeSceneDesc('tidal','Tidal Vault')
]}
const local=__LOCAL_BSP__
export const quake:SceneGroup={...original,name:'Quake • Local maps',sceneDescs:local.map(id=>
  original.sceneDescs.find(d=>typeof d!=='string'&&d.id===id)??new QuakeSceneDesc(id)
)}
const courses=Object.values(import.meta.glob<Course>(['../routes/*.json','../routes/authored/*.json'],{eager:true,import:'default'}))
export const courseFor=(scene:string)=>courses.find(c=>c.scene===scene)
export const spawn=new URLSearchParams(location.search).get('spawn')??undefined


export function chooser(groups:SceneGroup[],current:string) {
  const el=(id:string)=>document.getElementById(id)!
  const dialog=el('picker') as HTMLDialogElement
  const select=el('spawn') as HTMLSelectElement
  const search=el('search') as HTMLInputElement
  const mini=el('mini') as HTMLCanvasElement
  const photo=el('thumbnail') as HTMLImageElement
  const buttons=new Map<string,HTMLButtonElement>()
  const spoiler=el('spoiler') as HTMLDetailsElement
  const chart=el('chart') as HTMLCanvasElement
  mini.onclick=()=>mini.classList.toggle('expanded')
  chart.onclick=()=>chart.classList.toggle('expanded')
  let selected=current,version=0
  function choose(id:string,label:string) {
    selected=id
    const c=courseFor(id)
    const map=id.split('/')[1]
    for(const [key,btn] of buttons) btn.setAttribute('aria-pressed',String(key===id))
    el('title').textContent=label
    select.replaceChildren()
    for(const key of c?.spawns??[]) select.add(new Option('On course · '+key,key))
    select.add(new Option('Free drive','free-0'))
    if(current===id && spawn && Array.from(select.options).some(o=>o.value===spawn)) select.value=spawn
    photo.hidden=!c
    if(!photo.hidden) photo.src='/thumbnails/'+map+'.jpg'
    mini.hidden=!c
    const serial=++version
    const v=c?new Voyage(c,localStorage):undefined
    const exploration=new Exploration(id,v,localStorage,Number(new URLSearchParams(location.search).get('seed')??44))
    spoiler.open=false
    mini.hidden=true
    chart.hidden=true
    el('mapStatus').textContent=''
    let task:ReturnType<typeof loadChart>|undefined
    async function refresh(){
      chart.classList.remove('expanded')
      mini.classList.remove('expanded')
      const reveal=spoiler.open
      chart.hidden=!reveal
      mini.hidden=reveal||!c&&!exploration.points.length
      if(chart.hidden && mini.hidden) return
      const target=reveal?chart:mini
      target.getContext('2d')!.clearRect(0,0,target.width,target.height)
      try {
        const draw=await (task??=loadChart(id,v))
        if(serial!==version||spoiler.open!==reveal)return
        draw(target,undefined,reveal?undefined:exploration,select.value)
      } catch {
        if(serial===version) el('mapStatus').textContent='Unable to load map'
      }
    }
    spoiler.ontoggle=refresh
    select.onchange=refresh
    void refresh()
  }
  for(const group of groups) for(const desc of group.sceneDescs) if(typeof desc!=='string') {
    const id=group.id+'/'+desc.id
    const btn=document.createElement('button')
    btn.textContent=desc.name
    if(courseFor(id)) btn.className='routed'
    btn.onclick=()=>choose(id,desc.name)
    buttons.set(id,btn)
    el('entries').append(btn)
    if(current===id) el('map').textContent=desc.name+'  ▾'
  }
  // Keep the original map order within the routed and free-only groups.
  for(const [id,btn] of buttons) if(!courseFor(id)) el('entries').append(btn)
  el('map').onclick=()=>{
    search.value=''
    for(const btn of buttons.values()) btn.hidden=false
    buttons.get(current)?.click()
    dialog.showModal()
    buttons.get(current)?.scrollIntoView({block:'nearest'})
  }
  search.oninput=()=>{for(const btn of buttons.values()) btn.hidden=!btn.textContent?.toLowerCase().includes(search.value.toLowerCase())}
  el('close').onclick=()=>dialog.close()
  el('launch').onclick=()=>{
    const url=new URL(location.pathname,location.origin)
    url.hash=selected
    url.searchParams.set('spawn',select.value)
    if(location.search===url.search) { location.hash=selected;location.reload() }
    else location.assign(url.href)
  }
}
