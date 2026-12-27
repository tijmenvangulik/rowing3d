import { azeroth, towns } from '../src/game/azeroth.ts'
import { readdirSync, readFileSync } from 'node:fs'
import { coral } from '../src/game/coral.ts'
import { regions } from '../src/game/regions.ts'
import { circuit, ports } from '../src/game/hyrule.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { sunspire } from '../src/game/sunspire.ts'
import { aurora } from '../src/game/aurora.ts'

// Original courses don't use the browser-only Studio camera clip player.
const bundle=await build({stdin:{contents:"export {Voyage} from './src/game/course'; export {Tuning} from './src/tuning'",resolveDir:process.cwd()},
  define:{'import.meta.env.DEV':'false','import.meta.env.MODE':'"production"'},bundle:true,format:'esm',write:false,
  plugins:[{name:'no-studio',setup(b){
    // Keep this original-course unit fixture independent of lazy scene loaders.
    b.onResolve({filter:/^\.\/catalog$/},()=>({path:'catalog',namespace:'mock-catalog'}))
    b.onLoad({filter:/.*/,namespace:'mock-catalog'},()=>({contents:'export const tests=undefined; export async function loadCatalog(){}; export function toggleCatalog(){}'}))
    b.onResolve({filter:/^\.\/saves$/},()=>({path:'saves',namespace:'mock'}))
    b.onLoad({filter:/^saves$/,namespace:'mock'},()=>({contents:`
      export const profiles={data:{getItem:()=>JSON.stringify(['Marina>Quay'])}}
      export const seed=44
    `}))
    b.onResolve({filter:/noclip\/Studio$/},()=>({path:'studio',namespace:'mock'}))
    b.onLoad({filter:/.*/,namespace:'mock'},()=>({contents:'export class CameraAnimationManager {} export const InterpolationStep={}'}))
  }}]})
const {Voyage,Tuning}:typeof import('../src/game/course.ts') & typeof import('../src/tuning.ts')=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))

test('arrivals unlock a junction and its untraveled exits for this map variant',()=>{
  const saves=new Map<string,string>()
  const storage={getItem:(key:string)=>saves.get(key)??null,setItem:(k:string,v:string)=>saves.set(k,v)}
  const v=new Voyage(sunspire,storage)
  v.advance(v.remaining-1,0,0)
  assert.deepEqual(v.starts,sunspire.spawns)
  assert.equal(v.advance(1,0,0),'Quay')
  assert.deepEqual(v.starts,[...sunspire.spawns!,'Quay'])
  const resume=new Voyage(sunspire,storage,'Quay>Old Town')
  assert.equal(resume.from,'Quay')
  assert.equal(resume.to,'Old Town')
  assert.equal(resume.progress,0)
  assert.equal(resume.advance(resume.remaining,0,0),undefined,'Old Town is an initial start')
  assert.equal(new Voyage(sunspire,storage,'Quay>Old Town',92).from,'Marina')
  assert.equal(new Voyage(sunspire,storage,'Breakwater>Beacon').from,'Marina')
  resume.visited.clear()
  assert.deepEqual(resume.starts,sunspire.spawns)
})

test('shared tracks unlock only reached destinations, once per junction',()=>{
  const storage={getItem:()=>JSON.stringify(['Wharf>Ferry','Haven>Ferry','obsolete>track']),setItem:()=>{}}
  const v=new Voyage(aurora,storage,'Ferry>Haven')
  assert.deepEqual(v.starts,[...aurora.spawns!,'Ferry'])
  assert.deepEqual(v.trails.map(t=>t.key).sort(),Object.keys(aurora.paths!).sort())
  const shared=v.trails.find(t=>t.key==='Ferry>Wharf')!
  assert.ok(v.explored(shared.from,shared.to))
  assert.equal(v.from,'Ferry')
  assert.equal(v.to,'Haven')
  assert.ok(v.matrix().every(Number.isFinite))
  assert.equal(v.directions('Ferry').find(d=>d.key==='Ferry>Wharf')?.label,'Wharf')
  v.place('Trestle>Ferry',.5)
  assert.equal(v.advance(v.remaining,0,0),undefined)
  assert.equal(v.starts.includes('Wharf'),false)
})

test('VR stick and trigger select a reached junction and an outgoing track',()=>{
  // Skip the desktop settings form. toggleVR initializes the controller menu.
  const menu=Object.create(Tuning.prototype) as InstanceType<typeof Tuning>
  const scene={id:sunspire.scene,name:sunspire.name,course:sunspire}
  menu.toggleVR([{name:'Stillwater',scenes:[scene]}],scene.id)
  const stick=(x:number,y=0)=>menu.navigate({inputSources:[{gamepad:{axes:[x,y]}}]} as any,0)
  assert.equal(menu.confirmCourse(),undefined)
  assert.equal(menu.confirmCourse(),undefined)
  stick(-1)
  assert.equal(menu.confirmCourse(),undefined)
  stick(0,-1)
  assert.equal(menu.confirmCourse(),undefined)
  stick(1)
  assert.deepEqual(menu.confirmCourse(),{...scene,start:'Quay>Old Town'})
})

test('both directions share geometry, one buoy trail and one exploration credit',()=>{
  const authored=readdirSync('routes/authored').filter(f=>f.endsWith('.json'))
    .map(f=>JSON.parse(readFileSync('routes/authored/'+f,'utf8')))
  const linked=Object.keys(ports).map(id=>circuit(id,JSON.parse(readFileSync('plans/hyrule/'+id+'.json','utf8')),
    authored.find(c=>c.scene==='oot3d/'+id)))
  for(const c of [sunspire,coral,aurora,...regions.map(r=>r.course),...authored,...linked]){
    const storage={getItem:()=>null,setItem:()=>{}}
    const v=new Voyage(c,storage)
    assert.equal(v.trails.length,Object.keys(c.paths).length,c.id)
    assert.equal(v.tracks.size,2*v.trails.length-(c.outboundOnly?.length??0),c.id)
    for(const {from,to,track,key} of v.trails){
      const reverse=to+'>'+from
      const oneWay=c.outboundOnly?.includes(key)??false
      if(oneWay) assert.ok(!v.tracks.has(reverse),key)
      else assert.deepEqual(v.tracks.get(reverse)?.points,track.points.slice().reverse(),key)
      assert.equal(v.directions(to).some(d=>d.key===reverse),!oneWay,key)
      for(const direction of oneWay?[key]:[reverse,key]){
        v.place(direction,.99)
        assert.ok(v.exits.length>=1 && v.exits.length<=3,direction)
        if(c.scene.startsWith('oot3d/') && c.portals && !c.portals[v.to]) {
          assert.ok(!v.exits.includes(v.from),direction+' doubles back')
          assert.ok(!c.portals[v.exits[v.choice.selected]],direction+' forces a crossing')
        }
        assert.ok(v.matrix().every(Number.isFinite),direction)
        v.advance(v.remaining,0,0)
        assert.ok(v.explored(from,to) && v.explored(to,from),direction)
        assert.ok(v.track,direction)
      }
    }
    assert.equal(v.visited.size,v.trails.length,c.id)
  }
})

test('returning unlocks the other end without adding another route on reload',()=>{
  let saved='["Wharf>Ferry"]'
  const storage={getItem:()=>saved,setItem:(_:string,value:string)=>{saved=value}}
  const v=new Voyage(aurora,storage,'Ferry>Wharf')
  assert.ok(!v.starts.includes('Wharf'))
  assert.equal(v.advance(v.remaining,0,0),'Wharf')
  const restored=new Voyage(aurora,storage)
  assert.equal(restored.visited.size,1)
  assert.ok(restored.starts.includes('Wharf') && restored.starts.includes('Ferry'))
})

test('Sunspire reverse forks offer left, centre and right at Pier',()=>{
  for(const [index,x] of [-.14,0,.14].entries()){
    const v=new Voyage(sunspire,{getItem:()=>null,setItem:()=>{}},'Marina>Pier')
    assert.equal(v.exits.length,3)
    const dest=v.exits[index]
    v.place('Marina>Pier',.95)
    for(let i=0;i<6;i++) v.advance(0,x,.05)
    v.advance(v.remaining,0,0)
    assert.equal(v.to,dest)
  }
})

test('Coral Bay displays the actual streets while accepting original save and spawn keys',()=>{
  const storage={getItem:()=>JSON.stringify(['Bayside>Airfield','Riviera>Marina']),setItem:()=>{}}
  const v=new Voyage(coral,storage,'Airfield>Depot')
  assert.equal(v.from,'Airfield')
  assert.equal(v.directions('Bayside').find(d=>d.key==='Bayside>Airfield')?.label,'North Shore')
  assert.equal(v.directions('Riviera').find(d=>d.key==='Riviera>Marina')?.label,'East Avenue')
  assert.equal(v.visited.size,2)
})

test('Wuhu offers every connecting leg by lean and keeps the camera continuous',()=>{
  const course=JSON.parse(readFileSync('routes/authored/WuhuIsland.json','utf8'))
  const storage={getItem:()=>JSON.stringify(['Castle>Spillway']),setItem:()=>{}}
  const v=new Voyage(course,storage)
  assert.ok(v.starts.includes('Spillway'))
  assert.ok(v.explored('Spillway','Castle'))
  assert.equal(v.trails.length,54)
  let approaches=0,choices=0
  for(const [key,track] of v.tracks) {
    v.place(key,0)
    const {from,to,exits}=v
    assert.deepEqual([...exits].sort(),course.nodes[to][2].filter((id:string)=>id!==from).sort())
    if(exits.length<2) continue
    approaches++
    assert.ok(track.length>=2*course.headingBlend)
    for(const [i,exit] of exits.entries()) {
      choices++
      v.place(key,1-12/track.length)
      const lean=i===0?-.12:i===exits.length-1?.12:0
      for(let j=0;j<4;j++) v.advance(.3,lean,.1)
      assert.equal(v.choice.selected,i,key+' to '+exit)
      const yaw=()=>{const m=v.matrix();return Math.atan2(m[8],m[10])}
      let last=yaw()
      while(v.from===from || v.progress<course.headingBlend+.2) {
        v.advance(.2,0,.04)
        const angle=yaw()
        assert.ok(Math.cos(angle-last)>Math.cos(.1),key+' to '+exit+' at '+v.progress)
        last=angle
      }
      assert.equal(v.to,exit)
    }
  }
  assert.equal(approaches,66)
  assert.equal(choices,132)
})

test('VR opens the grid from the normal menu and navigates across rows and pages',()=>{
  const menu=Object.create(Tuning.prototype) as InstanceType<typeof Tuning>
  const scenes=Array.from({length:11},(_,i)=>({id:String(i),name:String(i),course:sunspire}))
  menu.toggleVR([{name:'Rides',scenes:[scenes[0]]},{name:'More',scenes:scenes.slice(1)}],'0')
  const stick=(x:number,y:number)=>{
    for(const axes of [[x,y],[0,0]]) menu.navigate({inputSources:[{gamepad:{axes}}]} as any,0)
  }
  assert.equal(menu.showGrid,false)
  menu.confirmCourse()
  assert.equal(menu.showGrid,true)
  stick(0,-1)
  assert.equal(menu.showGrid,false)
  menu.confirmCourse()
  stick(1,0)
  menu.confirmCourse()
  stick(0,-1)
  assert.equal(menu.showGrid,true,'back returns to sets')
  menu.confirmCourse()
  for(let i=0;i<3;i++) stick(0,1)
  menu.confirmCourse()
  menu.confirmCourse()
  assert.equal(menu.confirmCourse()?.id,'10')
})

test('WoW crossings are optional, reachable by lean, and land on matching trails',()=>{
  const storage={getItem:()=>null,setItem:()=>{}}
  const load=(id:string)=>JSON.parse(readFileSync('routes/authored/'+id+'.json','utf8'))
  for(const id of Object.keys(towns)) {
    const base=load(id),course=azeroth(base)
    const ride=new Voyage(course,storage)
    assert.equal(ride.key,'explored:'+base.id)
    assert.deepEqual(Object.keys(course.portals!).sort(),Object.keys(towns).filter(k=>k!==id).sort())
    const seen=new Set<string>()
    do {
      assert.ok(!seen.has(ride.from))
      seen.add(ride.from)
      assert.ok(!course.portals![ride.to])
      const dest=ride.exits.find(key=>course.portals![key])
      if(dest) {
        const trip=new Voyage(course,storage)
        trip.place(ride.from+'>'+ride.to,0)
        trip.advance(trip.remaining-2,0,.01)
        const lean=trip.exits.indexOf(dest)===0?-1:1
        for(let i=0;i<3;i++) trip.advance(.1,lean,.1)
        assert.ok(trip.prompt.includes(towns[dest]))
        trip.advance(trip.remaining,0,.01)
        assert.equal(trip.to,dest)
        const arrival=new Voyage(azeroth(load(dest)),storage,id)
        assert.equal(arrival.from,id)
        assert.deepEqual(arrival.track.points,arrival.tracks.get(arrival.to+'>'+id)!.points.slice().reverse())
        arrival.advance(arrival.remaining,0,.01)
        assert.equal(arrival.to,arrival.course.through![arrival.from])
      }
      ride.advance(ride.remaining,0,.01)
    } while(ride.from!==course.start)
    for(const fork of Object.keys(course.through!)) assert.ok(seen.has(fork))
  }
})

test('Kakariko lean choices follow the viewed fork on both sides of the loop',()=>{
  const course=circuit('spot01',JSON.parse(readFileSync('plans/hyrule/spot01.json','utf8')))
  const ride=new Voyage(course,{getItem:()=>null,setItem:()=>{}})
  for(const [key,left,right] of [['Square>Lane','Well','Porch'],['West>Porch','Lane','South']]) {
    for(const lean of [-.15,.15]) {
      ride.place(key,.9)
      assert.deepEqual(ride.exits,[left,right])
      for(let i=0;i<3;i++) ride.advance(0,lean,.1)
      ride.advance(ride.remaining+.01,0,.01)
      assert.equal(ride.to,lean<0?left:right)
    }
  }
})

test('the ranch jump only exits the infield, including with old reverse credit',()=>{
  const c=circuit('spot20',JSON.parse(readFileSync('plans/hyrule/spot20.json','utf8')))
  const v=new Voyage(c,{getItem:()=>JSON.stringify(['South>Infield']),setItem:()=>{}})
  assert.ok(v.explored('Infield','South'))
  assert.ok(!v.tracks.has('South>Infield'))
  assert.ok(!v.directions('South').some(d=>d.key==='South>Infield'))
  for(const key of v.tracks.keys()){
    v.place(key,0)
    if(v.to==='South') assert.ok(!v.exits.includes('Infield'))
  }
  v.place('Bend>Infield',0)
  assert.deepEqual(v.exits,['South'])
  v.advance(v.remaining+.01,0,0)
  assert.equal(v.to,'South')
})

test('neutral steering crosses the castle bridge from either approach and returns to land',()=>{
  const c=circuit('ganon_tou',JSON.parse(readFileSync('plans/hyrule/ganon_tou.json','utf8')))
  const v=new Voyage(c,{getItem:()=>null,setItem:()=>{}})
  for(const approach of ['Rise>Bridge','Ruins>Bridge']){
    v.place(approach,0)
    for(const dest of ['Keep','Bend','Landing','Keep','Bridge','Slope']){
      v.advance(v.remaining+.01,0,0)
      assert.equal(v.to,dest)
    }
  }
})

test('Wuhu splits the common road once and keeps exploration credit in both directions',()=>{
  const c=JSON.parse(readFileSync('routes/authored/WuhuIsland.json','utf8'))
  const saved=['Steps>North','North>Ruins']
  const v=new Voyage(c,{getItem:()=>JSON.stringify(saved),setItem:()=>{}})
  assert.ok(v.explored('Steps','Terrace') && v.explored('Ruins','Terrace'))
  assert.ok(v.explored('North','Terrace'))
  assert.ok(v.starts.includes('North') && v.starts.includes('Ruins'))
  assert.ok(!v.starts.includes('Steps'))
  v.place('North>Terrace',0)
  assert.deepEqual(v.exits,['Ruins','Steps'])
  v.place('Terrace>North',0)
  assert.deepEqual(v.exits,['Windmills','Pier'])
})
