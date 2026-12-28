import { MapGrid } from './render/mapGrid'
import { placeName } from './game/placeNames'
import type { GameChoice, RouteChoice } from './maps'
import library from './game/music.json'
import islandMix from '../soundtracks/sunspire.json'
import rideMusic from './game/rideMusic.json'
import { profiles, seed } from './saves'
import { Voyage } from './game/course'
import { calibrationKey } from './game/profiles'
import { boatDefaults, strokeDistance, terrainLevels } from './game/rowing'
import { trackingDefaults } from './game/motion'

const revision=import.meta.env.DEV && new URL(import.meta.url).pathname.match(/^\/__ride\/([a-f0-9]{6})/)?.[1]
const defaults={...boatDefaults,...trackingDefaults,musicPercent:30,musicChoice:0,xrAA:0}
const music=import.meta.env.MODE==='sunspire'?library.filter(m=>m.file===islandMix.music)
  :import.meta.env.MODE==='ergometer'?library.filter(m=>rideMusic.includes(m.file)):library
const choices=['Course default','Off',...music.map(m=>m.title)]
const edgeModes=['Auto','FXAA','4× MSAA']
type Key=keyof typeof defaults
type Control={key:Key,label:string,min:number,max:number,step:number,unit:string}
const controls:Control[]=[
  {key:'strength',label:'Machine strength',min:1,max:10,step:1,unit:' / 10'},
  {key:'strokeMetres',label:'Distance at level 5',min:.5,max:15,step:.01,unit:' m'},
  {key:'gainPercent',label:'Change per level',min:0,max:20,step:1,unit:'%'},
  {key:'maxSpeed',label:'Speed limit',min:1,max:15,step:.1,unit:' m/s'},
  {key:'drag',label:'Drag',min:.05,max:1.5,step:.01,unit:' /s'},
  {key:'terrain',label:'Terrain effect',min:0,max:terrainLevels.length-1,step:1,unit:''},
  {key:'reachCm',label:'Forward reach',min:4,max:50,step:1,unit:' cm'},
  {key:'driveCm',label:'Pull back',min:4,max:60,step:1,unit:' cm'},
  {key:'smoothingMs',label:'Motion smoothing',min:5,max:200,step:5,unit:' ms'},
  {key:'leanPercent',label:'Steering sensitivity',min:0,max:250,step:5,unit:'%'},
  {key:'musicChoice',label:'Music track',min:0,max:choices.length-1,step:1,unit:''},
  {key:'musicPercent',label:'Music volume',min:0,max:100,step:5,unit:'%'},
  {key:'xrAA',label:'VR edge smoothing',min:0,max:edgeModes.length-1,step:1,unit:''},
]

const optionsFor=(key:Key)=>key==='terrain'?terrainLevels:key==='musicChoice'?choices:key==='xrAA'?edgeModes:undefined
const format=(control:Control,value:number)=>optionsFor(control.key)?.[value]??value.toFixed(control.step===.01?2:control.step===.1?1:0)+control.unit

export class Tuning {
  readonly values={...defaults}
  private index=0
  private held=''
  private repeatAt=0
  openVR=false
  private dialog=document.querySelector<HTMLDialogElement>('#tuning')!
  private inputs:(HTMLInputElement|HTMLSelectElement)[]=[]
  private courseMusic?:string
  onMusicChange?:(file:string|undefined,percent:number)=>void

  get musicFile() {
    const choice=this.values.musicChoice
    return choice===0?this.courseMusic:music[choice-2]?.file
  }

  setCourseMusic(file?:string) {
    this.courseMusic=file
    const select=document.querySelector<HTMLSelectElement>('#sim-musicChoice')!
    const title=music.find(m=>m.file===file)?.title??'ambience only'
    select.options[0].text='Course default · '+title
    this.syncMusic()
  }

  private syncMusic() {
    const track=music.find(m=>m.file===this.musicFile)
    document.getElementById('music-credit')!.hidden=!track
    if(track) {
      const link=document.querySelector<HTMLAnchorElement>('#music-title')!
      link.textContent=track.title
      link.href=track.source
    }
    this.onMusicChange?.(this.musicFile,this.values.musicPercent)
  }

  constructor() {
    for(const control of controls) {
      const {key,min,max,step,label}=control
      const row=document.createElement('label')
      const options=optionsFor(key)
      const input=document.createElement(options?'select':'input')
      row.innerHTML='<span>'+label+'</span>'
      if(input instanceof HTMLSelectElement && options) {
        options.forEach((name,index)=>input.add(new Option(name,String(index))))
      } else {
        Object.assign(input,{type:'range',min,max,step})
        row.append(document.createElement('output'))
      }
      row.append(input)
      input.id='sim-'+key
      row.htmlFor=input.id
      input.oninput=()=>{
        this.values[key]=Number(input.value)
        this.sync(true)
      }
      this.inputs.push(input)
      const group=key==='terrain'?'#terrain-control':key==='strength'?'#strength'
        : key==='musicChoice' || key==='musicPercent'?'#music-control'
        : key in boatDefaults?'#handling':'#tracking'
      this.dialog.querySelector(group)!.append(row)
    }
    document.getElementById('settings')!.onclick=()=>this.dialog.showModal()
    document.getElementById('defaults')!.onclick=()=>{
      Object.assign(this.values,defaults)
      this.sync(true)
    }
    const copy=document.getElementById('copy-tuning')!
    copy.onclick=async()=>{
      const text=this.serialize(2)
      try {
        await navigator.clipboard.writeText(text)
        copy.textContent='Copied'
        setTimeout(()=>{copy.textContent='Copy settings'},1600)
      } catch {
        window.prompt('Copy your rowing settings',this.serialize())
      }
    }
    this.load()
  }

  load() {
    Object.assign(this.values,defaults)
    try {
      const stored=JSON.parse(profiles.data.getItem(calibrationKey)??'{}')
      for(const {key,min,max} of controls) {
        if(key==='musicChoice') {
          // Profiles store the file name so adding tracks never shifts a selection.
          const i=music.findIndex(m=>m.file===stored.musicFile)
          this.values.musicChoice=stored.musicFile==='off'?1:i<0?0:i+2
          continue
        }
        const n=stored[key]
        if(Number.isFinite(n) && n>=min && n<=max && (!optionsFor(key)||Number.isInteger(n))) this.values[key]=n
      }
    } catch { /* Use the initial calibration if local data is unavailable. */ }
    this.sync(false)
  }

  serialize(space?:number) {
    const {musicChoice,...values}=this.values
    return JSON.stringify({...values,musicFile:musicChoice===1?'off':music[musicChoice-2]?.file},null,space)
  }

  private sync(save:boolean) {
    controls.forEach((control,i)=>{
      const input=this.inputs[i],value=this.values[control.key]
      input.value=String(value)
      if(input instanceof HTMLSelectElement) return
      const text=format(control,value)
      input.previousElementSibling!.textContent=text
      input.setAttribute('aria-valuetext',text)
    })
    this.syncMusic()
    const s=this.values
    const boost=Math.min(s.maxSpeed,strokeDistance(s)*s.drag)
    document.getElementById('prediction')!.textContent=
      (boost/s.drag).toFixed(2)+' m per stroke on flat  ·  '+boost.toFixed(2)+' m/s from rest'
    if(save) {
      try { profiles.data.setItem(calibrationKey,this.serialize()) }
      catch { document.getElementById('save-note')!.textContent='Changes apply to this session only.' }
    }
  }

  private games:GameChoice[]=[]
  private setIndex=0
  private initialSet=0
  private initialScene=0
  private sceneIndices:number[]=[]
  private get scenes():RouteChoice[] { return this.games[this.setIndex]?.scenes??[] }
  private sceneIndex=0
  private stage:'menu'|'sets'|'scene'|'spawn'|'direction'='menu'
  private starts:string[]=[]
  private startIndex=0
  private routes:ReturnType<Voyage['directions']>[]=[]
  private directionIndex=0
  private grid=new MapGrid()
  courseStatus=''
  loadPercent?:number

  get showGrid() { return this.index===-1 && this.stage!=='menu' }

  private selectScene(index:number) {
    this.sceneIndices[this.setIndex]=this.sceneIndex=index
    const course=this.scenes[index].course
    const voyage=new Voyage(course,profiles.data,undefined,seed)
    const starts=voyage.starts
    this.routes=starts.map(from=>voyage.directions(from))
    this.starts=starts.map(id=>placeName(course,id))
    this.startIndex=this.directionIndex=0
    this.stage='scene'
    this.loadPercent=undefined
  }

  confirmCourse() {
    if(this.index!==-1) return
    this.held=''
    if(this.stage==='menu' && this.games.length>1) {
      this.stage='sets'
      return
    }
    if(this.stage==='menu' || this.stage==='sets') {
      this.selectScene(this.sceneIndices[this.setIndex])
      return
    }
    if(this.stage==='scene' && this.starts.length>1) {
      this.stage='spawn'
      return
    }
    const exits=this.routes[this.startIndex]
    if(this.stage!=='direction' && exits.length>1) {
      this.stage='direction'
      return
    }
    this.loadPercent=0
    return {...this.scenes[this.sceneIndex],start:exits[this.directionIndex].key}
  }

  toggleVR(games:GameChoice[],current:string) {
    if(!this.openVR) {
      this.games=games
      this.initialSet=this.setIndex=Math.max(0,games.findIndex(g=>g.scenes.some(r=>r.id===current)))
      this.sceneIndices=games.map(g=>Math.max(0,g.scenes.findIndex(r=>r.id===current)))
      this.initialScene=this.sceneIndex=this.sceneIndices[this.setIndex]??0
      this.stage='menu'
      this.index=this.scenes.length?-1:0
      this.courseStatus=''
      this.loadPercent=undefined
    }
    this.openVR=!this.openVR
    this.held=''
  }

  // Either controller can navigate. Repeat horizontal edits while held.
  navigate(session:XRSession,time:number) {
    let x=0,y=0
    for(const source of session.inputSources) {
      const axes=source.gamepad?.axes
      if(!axes) continue
      x=axes[2]??axes[0]??0
      y=axes[3]??axes[1]??0
      if(Math.max(Math.abs(x),Math.abs(y))>.6) break
    }
    if(Math.max(Math.abs(x),Math.abs(y))<=.6) {this.held='';return}
    const horizontal=Math.abs(x)>Math.abs(y)
    const sign=Math.sign(horizontal?x:y)
    const direction=(horizontal?'x':'y')+sign
    if(this.held===direction && time<this.repeatAt) return
    this.repeatAt=time+(this.held===direction?130:450)
    this.held=direction
    this.courseStatus=''
    if(this.showGrid) {
      if(this.stage==='scene' || this.stage==='sets') {
        const sets=this.stage==='sets'
        const index=sets?this.setIndex:this.sceneIndex
        const count=sets?this.games.length:this.scenes.length
        const next=index+sign*(horizontal?1:3)
        if(!horizontal && next<0) {
          this.stage=sets || this.games.length===1?'menu':'sets'
          if(this.stage==='menu') {
            this.setIndex=this.initialSet
            this.sceneIndex=this.initialScene
          }
        }
        else if(next>=0 && index!==Math.min(count-1,next)) {
          if(sets) this.setIndex=Math.min(count-1,next)
          else this.selectScene(Math.min(count-1,next))
        }
      } else if(!horizontal && sign<0) {
        this.stage=this.stage==='direction' && this.starts.length>1?'spawn':'scene'
        this.directionIndex=0
      } else if(horizontal && this.stage==='direction') {
        const count=this.routes[this.startIndex].length
        this.directionIndex=(this.directionIndex+sign+count)%count
      } else if(horizontal) {
        this.startIndex=(this.startIndex+sign+this.starts.length)%this.starts.length
        this.directionIndex=0
      }
    } else if(!horizontal) {
      const count=controls.length+Number(this.scenes.length>0)
      this.index+=sign
      if(this.index===controls.length) this.index=controls.length-count
      if(this.index<controls.length-count) this.index=controls.length-1
    } else if(this.index!==-1) {
      const {key,step,min,max}=controls[this.index]
      const next=this.values[key]+sign*(key==='strokeMetres' ? .1 : step)
      this.values[key]=Math.min(max,Math.max(min,Number(next.toFixed(2))))
      this.sync(true)
    }
  }

  get frameKey() {
    if(this.index===-1) return [this.setIndex,this.sceneIndex,this.stage,this.startIndex,this.directionIndex,this.courseStatus,this.loadPercent,this.grid.revision].join('/')
    return this.index+'/'+this.values[controls[this.index].key]
  }

  draw(c:CanvasRenderingContext2D) {
    if(this.index===-1 && this.stage==='sets') {
      this.grid.draw(c,this.games,this.setIndex,{stage:'sets'},revision||undefined)
      return
    }
    if(this.index===-1 && this.stage!=='menu') {
      const exits=this.routes[this.startIndex]
      const route=exits[this.directionIndex]
      const status=this.loadPercent===undefined?this.courseStatus:
        this.loadPercent===100?'Preparing map…':'Loading   '+this.loadPercent+'%'
      this.grid.draw(c,this.games,this.setIndex,{
        stage:this.stage,sceneIndex:this.sceneIndex,spawn:this.starts[this.startIndex],status,
        direction:exits.length>1?route.label:'',choice:this.stage==='spawn'?route.key.split('>')[0]:route.key,
      },revision||undefined)
      return
    }
    c.fillStyle='#081d29'
    c.fillRect(0,0,c.canvas.width,c.canvas.height)
    c.textAlign='center'
    c.fillStyle='#70e7ce'
    c.font='bold 38px sans-serif'
    if(this.index===-1) {
      c.fillText('↑   Choose a map   ↓',420,55)
      if(revision) {
        c.font='bold 26px monospace'
        c.fillText(revision,742,50)
      }
      c.font='bold 54px Georgia, serif'
      c.fillStyle='#fff8ea'
      c.fillText(this.scenes[this.sceneIndex].name,420,132,710)
      c.fillStyle='#ffc693'
      c.font='bold 34px sans-serif'
      c.fillText('Trigger to browse '+(this.games.length>1?this.games.length+' sets':this.scenes.length+' maps'),420,193)
      c.font='bold 30px sans-serif'
      c.fillStyle='#fff8ea'
      c.fillText('↑ ↓ Settings    ·    Grip to resume',420,264)
      return
    }
    const control=controls[this.index],value=this.values[control.key]
    c.fillText('↑  '+control.label+'  ↓     '+(this.index+1)+' / '+controls.length,420,52)
    c.fillStyle='#fff7df'
    c.font=control.key==='musicChoice'?'bold 42px sans-serif':'bold 72px sans-serif'
    c.fillText('‹  '+format(control,value)+'  ›',420,141,790)
    c.fillStyle='#285064'
    c.fillRect(60,170,720,14)
    c.fillStyle='#ffbd68'
    c.fillRect(60,170,720*(value-control.min)/(control.max-control.min),14)
    c.font='bold 34px sans-serif'
    c.fillText('Stick to adjust   ·   Grip to resume',420,255)
  }
}
