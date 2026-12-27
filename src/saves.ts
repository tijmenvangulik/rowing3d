import { Profiles } from './game/profiles'
import type { Tuning } from './tuning'

export const profiles=new Profiles(localStorage)
export const seed=Number(new URLSearchParams(location.search).get('seed')??44)

export function profileMenu(tuning:Tuning,change:()=>void,mapName:()=>string,clear:()=>void,flush:()=>void) {
  const get=(id:string)=>document.getElementById(id)!
  const dialog=get('profiles') as HTMLDialogElement
  const list=get('rider') as HTMLSelectElement
  const name=get('rider-name') as HTMLInputElement
  const status=get('profile-status')
  const refresh=()=>{
    list.replaceChildren(...profiles.entries.map(p=>new Option(p.name,p.id)))
    list.value=profiles.active.id
    get('delete-profile').hidden=!profiles.active.id
    get('open-profiles').textContent='Profile · '+profiles.active.name
    get('profile-map').textContent=mapName()
    name.value=''
    status.textContent=''
  }
  function update(action:()=>void) {
    const before=profiles.active.id,unlocked=profiles.testMaps
    try {
      flush()
      action()
      if(profiles.active.id!==before) {
        if(profiles.testMaps!==unlocked) {
          location.reload()
          return
        }
        tuning.load()
        change()
      }
      refresh()
    } catch(error) {
      list.value=profiles.active.id
      status.textContent=String(error instanceof Error?error.message:error)
    }
  }
  get('open-profiles').onclick=()=>{refresh();dialog.showModal()}
  list.onchange=()=>update(()=>profiles.select(list.value))
  get('new-profile').onclick=()=>update(()=>profiles.create(name.value,tuning.serialize()))
  get('rename-profile').onclick=()=>update(()=>profiles.rename(name.value))
  get('export-save').onclick=()=>update(()=>{
    const file=new Blob([profiles.exportSave(tuning.serialize())],{type:'application/json'})
    const link=document.createElement('a')
    link.href=URL.createObjectURL(file)
    link.download='stillwater-'+profiles.active.name+'-'+new Date().toISOString().slice(0,10)+'.json'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  })
  const file=get('save-file') as HTMLInputElement
  get('import-save').onclick=()=>file.click()
  file.onchange=async()=>{
    const selected=file.files?.[0]
    if(!selected) return
    file.value=''
    try {
      const text=await selected.text()
      update(()=>profiles.importSave(text))
    } catch {
      status.textContent='Could not read the save file.'
    }
  }
  get('delete-profile').onclick=()=>{
    if(confirm('Delete “'+profiles.active.name+'” and its settings, ride history and progress on every map?'))
      update(()=>profiles.deleteActive())
  }
  get('clear-current').onclick=()=>{
    if(confirmClear(mapName())) {
      clear()
      status.textContent='Cleared progress on '+mapName()+'.'
    }
  }
  refresh()
}

export function confirmClear(label:string) {
  return confirm('Clear explored routes and map coverage on '+label+' for “'+profiles.active.name+'”? This cannot be undone.')
}
