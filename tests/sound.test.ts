import { regions } from '../src/game/regions.ts'
import { aurora } from '../src/game/aurora.ts'
import { coral } from '../src/game/coral.ts'
import { sunspire } from '../src/game/sunspire.ts'
import { ports } from '../src/game/hyrule.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import {globSync,readFileSync,existsSync} from 'node:fs'
import {level,type Soundtrack} from '../src/game/sound.ts'

test('zones use nearest centre without stacking and can fade the background down',()=>{
  const nodes:Record<string,[number,number,string[]]>={A:[0,5,[]], B:[10,5,[]]}
  const track={file:'water.ogg',gain:1,near:['A','B'],radius:10}
  const cave={...track,height:[10,18] as [number,number]}
  assert.equal(level(cave,nodes,10,5,12),1)
  assert.equal(level(cave,nodes,10,5,20.5),.5)
  assert.equal(level(cave,nodes,10,5,23),0)
  assert.equal(level(track,nodes,10,5,0),1)
  assert.equal(level(track,nodes,5,5,0),.5)
  assert.equal(level(track,nodes,0,-5,0),0)
  assert.equal(level({...track,gain:0,outside:1},nodes,0,5,0),0)
  assert.equal(level({...track,gain:0,outside:1},nodes,0,30,0),1)
  assert.equal(level({file:'wind.ogg',gain:.7},nodes,100,100,0),.7)
})

test('every soundtrack references playable assets and existing course nodes',()=>{
  const read=(path:string)=>JSON.parse(readFileSync(path,'utf8'))
  const courses=[sunspire,coral,aurora,...regions.map(r=>r.course),...globSync('routes/**/*.json').map(read)]
  const seen=new Set<string>()
  for(const path of globSync('soundtracks/*.json')) {
    const {scene,tracks}:Soundtrack=read(path)
    assert.ok(scene && !seen.has(scene),path)
    seen.add(scene)
    for(const track of tracks) {
      assert.ok(existsSync('public/sounds/'+track.file),track.file)
      assert.ok(Number.isFinite(track.gain) && track.gain>=0,path)
      assert.ok(track.event===undefined || track.event==='stroke',path)
      if(track.height) {
        assert.ok(track.near && track.height.length===2 && track.height.every(Number.isFinite)
          && track.height[0]<=track.height[1],path)
      }
      if(track.near) {
        const course=courses.find(c=>c.scene===scene)
        assert.ok(course && track.near.length && Number.isFinite(track.radius) && track.radius!>0,path)
        assert.ok(Number.isFinite(track.outside??0) && (track.outside??0)>=0,path)
        for(const id of track.near) assert.ok(Object.hasOwn(course.nodes,id),path+' '+id)
      }
    }
  }
})

test('local loops reach their centres and all authored path samples have ambience',()=>{
  const read=(path:string)=>JSON.parse(readFileSync(path,'utf8'))
  for(const file of globSync('soundtracks/*.json')) {
    const mix:Soundtrack=read(file)
    const course=[sunspire,coral,aurora,...regions.map(r=>r.course)].find(c=>c.scene===mix.scene)??globSync('routes/authored/*.json').map(read).find(c=>c.scene===mix.scene)
    if(!course?.paths) continue
    const loops=mix.tracks.filter(track=>!track.event)
    if(!loops.length) continue
    const reached=new Set()
    for(const [edge,points] of Object.entries(course.paths) as [string,number[][]][]) {
      for(const [x,y,z] of points) {
        let total=0
        for(const track of loops) {
          const gain=level(track,course.nodes,x,-z,y)
          if(Math.abs(gain-track.gain)<.01) reached.add(track)
          total+=gain
          if(course.scene==='WiiSportsResort/WuhuIsland' && track.file==='cave_drips.ogg'
            && ['Lake>Castle','Falls>Span'].includes(edge)) assert.equal(gain,0,edge)
        }
        assert.ok(total>0,file+' '+edge)
      }
    }
    for(const track of loops) assert.ok(reached.has(track),file+' '+track.file)
  }
})

test('Wuhu Island and every verified map have an ambient soundtrack',()=>{
  const checklist=readFileSync('plans/map-selection.md','utf8')
  const maps=[...checklist.matchAll(/^- \[x\] \d+ .*?\[plan\]\(([^)]+\.json)\)/gm)].map(m=>m[1])
  assert.equal(maps.length,Number(checklist.match(/(\d+) of 20 verified/)?.[1]))
  const mixes:Soundtrack[]=globSync('soundtracks/*.json').map(file=>JSON.parse(readFileSync(file,'utf8')))
  const scenes=new Set<string>()
  for(const file of ['WuhuIsland.json',...maps]) {
    const course=JSON.parse(readFileSync('routes/authored/'+file,'utf8'))
    assert.ok(!scenes.has(course.scene),file)
    scenes.add(course.scene)
    const mix=mixes.find(m=>m.scene===course.scene)
    assert.ok(mix?.tracks.some(t=>!t.event && t.gain>0),file)
  }
})

test('music choices have local audio, source credits and valid course references',()=>{
  const catalog=JSON.parse(readFileSync('src/game/music.json','utf8'))
  const files=new Set<string>()
  for(const {title,file,source} of catalog) {
    assert.ok(title && !files.has(file),file)
    assert.equal(new URL(source).origin,'https://incompetech.com')
    assert.ok(existsSync('public/music/'+file),file)
    files.add(file)
  }
  const defaults=new Map<string,string>()
  for(const path of globSync('soundtracks/*.json')) {
    const {scene,music}:Soundtrack=JSON.parse(readFileSync(path,'utf8'))
    assert.ok(music && files.has(music),path)
    defaults.set(scene,music)
  }
  for(const path of globSync('routes/**/*.json')) {
    const {scene}=JSON.parse(readFileSync(path,'utf8'))
    assert.ok(defaults.has(scene),path)
  }
  const landings=JSON.parse(readFileSync('src/game/landingMusic.json','utf8'))
  for(const id of Object.keys(ports)) {
    assert.ok(files.has(defaults.get('oot3d/'+id)??landings[id]),id)
  }
})
