export type SaveData=Pick<Storage,'getItem'|'setItem'|'removeItem'>
type Profile={id:string,name:string}
const registry='rowing.profiles.v1'
export const calibrationKey='rowing.sim.v1'
export const testMapsKey='rowing.testMaps'
const savePrefixes=['explored:','survey:','footprint:','rowing.ride.v1.']

function validRecord(key:string,value:unknown) {
  if(key.startsWith('rowing.ride.v1.')) {
    const ride=value as {started:number,maps:Record<string,Record<string,number>>}
    return Number.isFinite(ride?.started) && ride.maps && typeof ride.maps==='object' &&
      Object.values(ride.maps).every(part=>['metres','seconds','strokes'].every(k=>Number.isFinite(part?.[k])))
  }
  if(!Array.isArray(value)) return false
  if(key.startsWith('footprint:'))
    return value.every(p=>Array.isArray(p) && p.length===3 && p.every(Number.isFinite))
  return (key.startsWith('explored:') || key.startsWith('survey:')) && value.every(v=>typeof v==='string')
}

// The original rider keeps the unprefixed keys. Renaming never moves map data.
export class Profiles {
  private storage:Storage
  private index={active:'',entries:[{id:'',name:'Default'}]}

  constructor(storage:Storage) {
    this.storage=storage
    const raw=storage.getItem(registry)
    if(raw) this.index=JSON.parse(raw)
  }
  get entries():readonly Profile[] { return this.index.entries }
  get active() { return this.entries.find(entry=>entry.id===this.index.active)! }
  private prefix(id:string) { return id?'rowing.profile.'+id+'.':'' }
  *keys(prefix:string) {
    const scope=this.prefix(this.active.id)
    for(let i=0;i<this.storage.length;i++) {
      const key=this.storage.key(i)
      if(key?.startsWith(scope+prefix)) yield key.slice(scope.length)
    }
  }
  get data():SaveData {
    const prefix=this.prefix(this.active.id)
    return {
      getItem:key=>this.storage.getItem(prefix+key),
      setItem:(key,value)=>this.storage.setItem(prefix+key,value),
      removeItem:key=>this.storage.removeItem(prefix+key),
    }
  }

  private commit(active:string,entries=this.index.entries) {
    this.storage.setItem(registry,JSON.stringify({active,entries}))
    this.index={active,entries}
  }
  private name(input:string,except?:string) {
    const name=input.trim()
    if(!name) throw Error('Enter a profile name.')
    if(this.entries.some(p=>p.id!==except && p.name.toLowerCase()===name.toLowerCase()))
      throw Error('That name is already in use.')
    return name
  }
  get testMaps() { return this.data.getItem(testMapsKey)==='1' }
  set testMaps(enabled:boolean) {
    if(enabled) this.data.setItem(testMapsKey,'1')
    else this.data.removeItem(testMapsKey)
  }
  exportSave(calibration=this.data.getItem(calibrationKey)??'{}') {
    const records:Record<string,unknown>={}
    const data=this.data
    for(const prefix of savePrefixes) for(const key of this.keys(prefix))
      records[key]=JSON.parse(data.getItem(key)!)
    return JSON.stringify({format:'stillwater-save',version:1,name:this.active.name,
      testMaps:this.testMaps,settings:JSON.parse(calibration),records})
  }
  importSave(text:string) {
    const save=JSON.parse(text)
    if(save?.format!=='stillwater-save' || save.version!==1 || typeof save.name!=='string' ||
      typeof save.testMaps!=='boolean' || !save.settings || typeof save.settings!=='object' ||
      Array.isArray(save.settings) || !save.records || typeof save.records!=='object' || Array.isArray(save.records))
      throw Error('Choose a Stillwater game save.')
    const entries:[string,string][]=[[calibrationKey,JSON.stringify(save.settings)]]
    if(save.testMaps) entries.push([testMapsKey,'1'])
    for(const [key,value] of Object.entries(save.records)) {
      if(!validRecord(key,value)) throw Error('Invalid game save data.')
      entries.push([key,JSON.stringify(value)])
    }
    const base=save.name.trim()
    let name=base
    for(let i=2;this.entries.some(p=>p.name.toLowerCase()===name.toLowerCase());i++)
      name=base+' ('+i+')'
    this.add(name,entries)
  }
  create(input:string,calibration:string) {
    this.add(input,[[calibrationKey,calibration]])
  }
  private add(input:string,entries:[string,string][]) {
    const name=this.name(input)
    const id=crypto.getRandomValues(new Uint32Array(4)).join('-')
    const prefix=this.prefix(id)
    try {
      for(const [key,value] of entries) this.storage.setItem(prefix+key,value)
      this.commit(id,[...this.entries,{id,name}])
    } catch(error) {
      for(const [key] of entries) this.storage.removeItem(prefix+key)
      throw error
    }
  }
  rename(input:string) {
    const {id}=this.active
    const name=this.name(input,id)
    this.commit(id,this.entries.map(entry=>entry.id===id?{id,name}:entry))
  }
  select(id:string) {
    if(!this.entries.some(entry=>entry.id===id)) throw Error('Unknown profile.')
    this.commit(id)
  }
  deleteActive() {
    const {id}=this.active
    if(!id) throw Error('The original profile cannot be deleted.')
    this.commit('',this.entries.filter(entry=>entry.id!==id))
    for(let i=this.storage.length-1;i>=0;i--) {
      const key=this.storage.key(i)
      if(key?.startsWith(this.prefix(id))) this.storage.removeItem(key)
    }
  }
}
