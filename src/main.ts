import 'reflect-metadata'
import './style.css'
import { mat4 } from 'gl-matrix'
import { Viewer, resizeCanvas } from './noclip/viewer'
import { createSwapChainForWebGL2, GfxPlatformWebGL2Config } from './noclip/gfx/platform/GfxPlatformWebGL2'
import { FPSCameraController } from './noclip/Camera'
import { WebXRContext } from './noclip/WebXR'
import { DataFetcher } from './noclip/DataFetcher'
import { DataShare } from './noclip/DataShare'
import { GlobalSaveManager } from './noclip/SaveManager'
import { SaveStateSerializer, type SaveState } from './noclip/SaveState'
import { SceneDatabase } from './noclip/SceneDatabase'
import { sceneGroup as examples } from './noclip/Example/Scenes'
import { loadRustLib } from './noclip/rustlib'
import { UI } from './noclip/ui'
import { prepareFrameDebugOverlayCanvas2D } from './noclip/DebugJunk'
import { loadChart } from './render/chart'
import { Exploration } from './game/exploration'
import { attachTrails } from './render/trails'
import { Lake, sceneGroup } from './render/lake'
import { Rowing } from './game/rowing'
import { Seat } from './xr/session'
import { Voyage } from './game/course'

import { canals, quake, chooser, courseFor, spawn } from './maps'
import { hull } from './game/hull.mjs'
import { QuakeDrive } from './game/quakeDrive'
import { Pilot } from './game/pilot'

declare global {
  interface Window { main: { viewer:Viewer, ui:UI, toplevel:HTMLElement, canvas:HTMLCanvasElement } }
}
const get=(id:string)=>document.getElementById(id)!
const hint=get('hint')
async function boot() {
  await loadRustLib()
  const canvas=document.querySelector('canvas')!
  const gl=canvas.getContext('webgl2',{antialias:false,depth:false,stencil:false})
  if(!gl) throw Error('This scene needs WebGL 2')
  const viewer=new Viewer(createSwapChainForWebGL2(gl,new GfxPlatformWebGL2Config()),canvas)
  const device=viewer.gfxDevice
  const ui=new UI(viewer)
  window.main={viewer,ui,canvas,toplevel:document.body}
  document.body.append(ui.elem)
  const db=new SceneDatabase(['Rowing',sceneGroup,canals,quake,'Development',examples])
  ui.sceneSelect.setSceneDatabase(db)
  const dataFetcher=new DataFetcher(ui.sceneSelect)
  dataFetcher.useDevelopmentStorage=true
  dataFetcher.debug=false
  const dataShare=new DataShare()
  const serializer=new SaveStateSerializer()
  const [id,...rest]=location.hash.slice(1).split(';')
  const desc=db.getSceneDescForId(id)||sceneGroup.sceneDescs[0]
  if(typeof desc==='string') throw Error('Invalid scene')
  const group=db.getSceneDescGroup(desc)
  chooser([sceneGroup,canals,quake],db.getSceneDescId(desc))
  if(group===canals) dataFetcher.getDataURLForPath=path=>'/data/'+path.replace(/^Quake\//,'Canals/')
  ui.sceneSelect.setCurrentDesc(group,desc)
  GlobalSaveManager.setCurrentSceneDescId(db.getSceneDescId(desc))
  const navigate=(id:string)=>{location.hash=id;location.reload()}
  ui.sceneSelect.onscenedescselected=d=>navigate(db.getSceneDescId(d))
  let free:QuakeDrive|undefined
  if(group===quake) {
    const fetchData=dataFetcher.fetchData.bind(dataFetcher)
    dataFetcher.fetchData=async (path,options)=>{
      const data=await fetchData(path,options)
      if(path.endsWith('.bsp')) free=new QuakeDrive(hull(data.createDataView()))
      return data
    }
  }
  const scene=await desc.createScene(device,{
    device,dataFetcher,dataShare,uiContainer:ui.sceneUIContainer,destroyablePool:[],
    inputManager:viewer.inputManager,viewerInput:viewer.viewerRenderInput,initialSceneTime:0,
    sceneLoader:{loadSceneById:(group,id,state)=>navigate(group+'/'+id+(state?';'+serializer.serializeSaveState(state):''))}
  })
  viewer.setScene(scene)
  viewer.setCameraController(new FPSCameraController())
  ui.setScenePanels(scene.createPanels?.()??[])
  ui.sceneChanged()
  const params=new URLSearchParams(location.search)
  let course=courseFor(db.getSceneDescId(desc))
  if(import.meta.env.DEV && group===quake && params.get('draft')===desc.id) {
    const draft=await (await fetch('/scout/'+desc.id+'/draft.json')).json()
    if(draft.course.scene!==db.getSceneDescId(desc)) throw Error('Mismatched draft')
    course={...draft.course,id:'draft-'+draft.course.id}
  }
  const lake=scene instanceof Lake ? scene.pilot : course?new Pilot(course,[],spawn):null
  const bsp=group===quake
  const edge=params.get('edge')
  const trails=get('trails')
  trails.hidden=!lake
  if(lake) {
    lake.trails=params.has('scout') ? params.has('buoys') : localStorage.getItem('trails')!=='off'
    attachTrails(scene,lake,viewer.viewerRenderInput,free?.world)
    trails.setAttribute('aria-pressed',String(lake.trails))
    trails.onclick=()=>{
      lake.trails=!lake.trails
      trails.setAttribute('aria-pressed',String(lake.trails))
      localStorage.setItem('trails',lake.trails?'on':'off')
    }
  }
  const startFree=!(edge && lake?.voyage.tracks.has(edge)) && !(course && spawn && Object.hasOwn(course.nodes,spawn))
  let roaming=bsp && startFree
  if(!bsp && startFree) lake?.toggleDrive()
  get('drive').hidden=!lake
  if(group===canals) lake?.shoals.push({x:0,z:-54,rx:6,rz:15},{x:0,z:-137,rx:6,rz:15})
  if(bsp && lake && edge && lake.voyage.tracks.has(edge)) {
    const v=lake.voyage
    const [from,to]=edge.split('>')
    v.from=from
    v.to=to
    v.progress=Math.max(0,Math.min(1,Number(params.get('at'))||0))*v.track.length
  }
  const camera=viewer.camera
  if(lake || free) mat4.copy(camera.worldMatrix,roaming?free!.pose:lake!.pose)
  const state: SaveState={cameraWorldMatrix:camera.worldMatrix,sceneData:null}
  if(rest.length && serializer.deserializeSaveState(state,rest.join(';'))) {
    if(state.fovY) camera.fovY=state.fovY
    if(state.sceneData) scene.deserializeSaveState?.(state.sceneData)
  }
  camera.worldMatrixUpdated()
  const seat=new Seat()
  seat.worldScale=bsp?32:lake?.voyage.course.units??100
  viewer.xrCameraController=seat
  const xr=new WebXRContext(device,viewer.gfxSwapChain)
  let rowing=new Rowing(), auto=false, editing=false
  function edit(on:boolean) {
    editing=on
    if(lake) lake.editing=on
    get('overlay').hidden=on
    get('back').hidden=!on
    ui.elem.hidden=!on
    ui.toggleUI(on)
    if(on) {
      viewer.setCameraController(new FPSCameraController())
      if(lake||free) ui.enableStudioMode()
      viewer.setKeyMoveSpeed(6)
      canvas.focus()
    } else {
      if(ui.studioModeEnabled) ui.disableStudioMode()
      viewer.cameraController=null
      document.body.focus()
    }
  }
  edit((!lake && !free) || rest.length>0)
  get('studio').onclick=()=>edit(true)
  get('back').onclick=()=>lake||free?edit(false):navigate('Stillwater/Frostwater')
  ui.playPauseButton.onplaypause=playing=>{ viewer.sceneTimeScale=playing?1:0; ui.setIsPlaying(playing) }
  viewer.oncamerachanged=()=>ui.setShareSaveState(db.getSceneDescId(desc)+';'+serializer.serializeSaveState(state))
  const resize=()=>resizeCanvas(canvas,innerWidth,innerHeight,Math.min(1.5,devicePixelRatio))
  resize()
  window.addEventListener('resize',resize)
  const stroke=()=>rowing.stroke()
  get('row').onclick=stroke
  get('auto').onclick=()=>{
    auto=!auto
    get('auto').textContent=auto?'Stop cruise':'Cruise'
  }
  function restart() {
    free?.reset()
    if(lake) {
      const driving=!!lake.drive
      lake.drive=undefined
      lake.voyage=new Voyage(lake.voyage.course,localStorage,spawn)
      drawMap=undefined
      loading=false
      if(driving) lake.toggleDrive()
    }
    rowing=new Rowing()
    seat.reset()
  }
  get('restart').onclick=restart
  function driveLabel() {
    get('drive').textContent=roaming||lake?.drive?'Join course':'Free drive'
    get('drive').setAttribute('aria-pressed',String(roaming||!!lake?.drive))
  }
  const toggleDrive=()=>{
    if(!lake || editing) return
    if(free) {
      if(!roaming) mat4.copy(free.pose,lake.pose)
      roaming=!roaming
    } else lake.toggleDrive()
    driveLabel()
  }
  driveLabel()
  get('drive').onclick=toggleDrive
  get('overlay').addEventListener('click',()=>{if(!editing) canvas.focus()})
  window.addEventListener('keydown',e=>{
    if(editing || e.repeat || document.querySelector('dialog[open]')) return
    if(e.code==='Space') { e.preventDefault();stroke() }
    if(e.code==='KeyR') restart()
    if(e.code==='KeyT') trails.click()
    if(e.code==='KeyF') toggleDrive()
  })
  get('vr').hidden=!xr.isSupported
  xr.onsupportedchanged=()=>{get('vr').hidden=!xr.isSupported}
  xr.onstart=()=>{
    seat.reset()
    xr.xrLocalSpace.onreset=seat.reset
    xr.xrSession?.addEventListener('select',toggleDrive)
    if(lake) lake.inVR=true
    auto=false
    get('auto').textContent='Cruise'
  }
  xr.onend=()=>{if(lake) lake.inVR=false;resize()}
  const start=()=>xr.start().catch(error=>{xr.end();hint.textContent=String(error)})
  get('vr').onclick=()=>void start()
  ui.xrSettings.onWebXRStateRequested=enabled=>enabled?void start():xr.end()
  ui.xrSettings.setVisible(false)
  // Agent inspection runs only on the Vite dev server and never advances exploration.
  const scout=import.meta.env.DEV && bsp && params.has('scout')
  if(scout) {
    viewer.cameraController=null
    for(const el of [ui.elem,get('overlay'),get('back')]) el.hidden=true
    Object.assign(window,{scout: (pose:number[]|string, fraction=0)=>{
      if(typeof pose==='string') {
        const v=lake?.voyage
        if(!v?.tracks.has(pose)) throw Error('Unknown edge '+pose)
        const [from,to]=pose.split('>')
        v.from=from
        v.to=to
        v.progress=fraction*v.track.length
        mat4.copy(camera.worldMatrix,v.matrix())
      } else {
        const [x,y,z,yaw,pitch]=pose
        mat4.fromYRotation(camera.worldMatrix,yaw*Math.PI/180)
        mat4.rotateX(camera.worldMatrix,camera.worldMatrix,pitch*Math.PI/180)
        camera.worldMatrix[12]=-y
        camera.worldMatrix[13]=z
        camera.worldMatrix[14]=-x
      }
      camera.worldMatrixUpdated()
      const m=camera.worldMatrix
      return [-m[14],-m[12],m[13],Math.atan2(m[8],m[10])*180/Math.PI].map(Math.round)
    }})
  }
  const mapId=db.getSceneDescId(desc)
  const exploration=new Exploration(mapId,lake?.voyage,localStorage,Number(params.get('seed')??44))
  const radar=get('radar') as HTMLCanvasElement
  let loading=false, lastMap=-Infinity
  let drawMap:Awaited<ReturnType<typeof loadChart>>|undefined
  let last=performance.now()
  function frame(time:number,context:WebXRContext|null) {
    const dt=Math.max(0,(time-last)/1000)
    last=time
    prepareFrameDebugOverlayCanvas2D()
    if((lake || free) && !editing && !scout && !document.querySelector('dialog[open]')) {
      const v=lake?.voyage
      const head=context?seat.sample(context,dt):null
      const held=(key:string)=>Number(viewer.inputManager.isKeyDown(key))
      const x=head?.lean ?? (held('ArrowRight')-held('ArrowLeft'))*.14
      if(head?.stroke) stroke()
      if(!context||head) {
        if(auto) rowing.speed=bsp?2:5
        const before=rowing.distance
        rowing.advance(Math.min(dt,.1))
        const metres=rowing.distance-before
        if(roaming) {
          const lift=head?.lift??(held('ArrowUp')-held('ArrowDown'))
          rowing.distance=before+free!.advance(metres,x,dt,lift)
        } else if(lake?.drive) rowing.distance=before+lake.drive.advance(metres,x,dt)
        else v!.advance(metres,x,context ? dt : Math.min(dt,.1))
      }
      const nextPose=roaming?free!.pose:lake!.pose
      if(bsp && !roaming && rowing.distance>0) {
        const yaw=Math.atan2(seat.boat[8],seat.boat[10])
        const diff=Math.atan2(nextPose[8],nextPose[10])-yaw
        const smoothed=yaw+Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-8*dt))
        const rotation=mat4.fromYRotation(mat4.create(),smoothed)
        for(const i of [0,2,8,10]) nextPose[i]=rotation[i]
      }
      if(time-lastMap>100) {
        lastMap=time
        if(rowing.distance>0) exploration.sample(nextPose)
        if(!context) {
          if(!loading) {
            loading=true
            void loadChart(mapId,lake?.voyage,free?.world,lake?.shoals)
              .then(draw=>{drawMap=draw}).catch(console.error)
          }
          if(drawMap) {
            radar.hidden=false
            drawMap(radar,nextPose,exploration)
          }
        }
      }
      seat.boat=nextPose
      mat4.copy(camera.worldMatrix,seat.boat)
      camera.worldMatrixUpdated()
      get('distance').textContent=rowing.distance.toFixed(0)
      get('speed').textContent=rowing.speed.toFixed(1)
      get('fork').textContent=roaming?(free!.blocked?'Blocked · steer or change height':'Free drive'):lake!.prompt
      hint.textContent=roaming?'← → steer  ·  ↑ ↓ height  ·  Space to row':lake?.drive?'Lean or hold ← / → to steer  ·  F to join':v?.fork?'Lean or hold ← / → to choose a channel':'Space to row  ·  Lean at forks in VR'
    }
    viewer.update({time,webXRContext:context})
    if(editing) ui.update()
  }
  xr.onframe=time=>frame(time,xr)
  function desktop(time:number) {
    if(!xr.xrSession) frame(time,null)
    requestAnimationFrame(desktop)
  }
  requestAnimationFrame(desktop)
}
boot().catch(error=>{hint.textContent=String(error);console.error(error)})
