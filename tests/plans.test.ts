import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { compile, profile } from '../tools/plan.mjs'
import { decisions,overlap } from '../tools/routeReview.mjs'
import { gaps } from '../tools/gaps.mjs'
import { traceFloor } from '../tools/floor.mjs'
import { survey } from '../src/game/survey.mjs'
import { layerAt,layerHeights } from '../src/game/layers.mjs'
import { quakeMesh } from '../src/game/quakeMesh.mjs'

const read=(file:string)=>JSON.parse(readFileSync(file,'utf8'))
test('plain triangles supply stacked floors, UVs, support and wall checks',()=>{
  const floor=(z:number)=>({texture:7,vertices:[[0,0,z,0,0],[256,0,z,256,0],[0,256,z,0,256]]})
  const mesh=survey([floor(0),floor(128),{texture:3,vertices:[[64,0,0],[64,128,0],[64,0,128]]}])
  const levels=mesh.surfaces(24,32)
  assert.deepEqual(layerHeights([levels]),[174,46])
  assert.equal(layerAt(levels,46)?.floor,0)
  assert.equal(layerAt(levels,174)?.floor,128)
  assert.equal(levels[0].u,24)
  assert.equal(mesh.line([32,16,46],[96,16,46]),false)
  assert.equal(mesh.line([32,16,174],[96,16,174]),true)
  assert.throws(()=>traceFloor(mesh,[[32,16,174],[260,16,174]],'test'),/missing tread/)
  assert.throws(()=>traceFloor({...mesh,avoid:[7]},[[32,16,174],[48,16,174]],'test'),/missing tread/)
})

test('Brass Tide gives both starts six full laps without retracing and an optional eastern circuit',()=>{
  const c=read('routes/authored/e2m7.json')
  assert.deepEqual(c.spawns,['Steps','Watch'])
  for(const spawn of c.spawns){
    const start=spawn+'>'+c.nodes[spawn][2][0]
    assert.equal(c.turns[start].length,2)
    const metres=profile(c.paths[start]).metres
    assert.ok(metres>=8 && metres<=18)
    const covered=new Set()
    let laps=0
    function walk(key:string,used:Set<string>,length:number){
      if(key===start && used.size) { assert.ok(length>200); laps++; return }
      const [a,b]=key.split('>')
      const physical=c.paths[key]?key:b+'>'+a
      // Other choices can switch direction after completing a subloop.
      if(used.has(physical)) return
      covered.add(physical)
      for(const next of c.turns[key]) walk(b+'>'+next,new Set(used).add(physical),length+profile(c.paths[physical]).metres)
    }
    walk(start,new Set(),0)
    assert.equal(laps,6)
    assert.equal(covered.size,Object.keys(c.paths).length)
  }
  const east=['Gallery','Gate','Basin','Landing','Ring','Tower','Gallery','Gate']
  for(let i=2;i<east.length;i++) assert.ok(c.turns[east[i-2]+'>'+east[i-1]].includes(east[i]))
  for(const {arms} of decisions(c)){
    assert.ok(arms[0].angle>arms[1].angle)
    for(const arm of arms) assert.ok(arm.metres>=8 && Math.abs(arm.angle)<=90)
  }
})
test('route overlap distinguishes stacked floors',()=>{
  const path=(z:number)=>({paths:{leg:[[0,z,0],[20,z,0]]}})
  assert.equal(overlap(path(0),path(.2)),100)
  assert.equal(overlap(path(0),path(5)),0)
})
for(const map of ['e1m1','e2m7']){
  const path='public/data/Quake/id1/maps/'+map+'.bsp'
  test(map+' compiles against static triangles',{skip:!existsSync(path)},()=>{
    const b=readFileSync(path)
    const world=quakeMesh(new DataView(b.buffer,b.byteOffset,b.byteLength))
    const plan=read('plans/'+map+'.json')
    const result=compile(plan,world)
    assert.ok(JSON.stringify(result)===JSON.stringify(read('routes/authored/'+map+'.json')),'stale compiled route')
    if(map==='e1m1'){
      assert.deepEqual(result.turns['Inlet>Split'],['Tunnel','Bridge'])
      assert.deepEqual(result.turns['Landing>Merge'],['Tunnel','Bridge'])
      assert.equal(result.paths['Split>Tunnel'].at(-1)[1],-280/32)
      assert.equal(result.paths['Split>Bridge'].at(-1)[1],-162/32)
      assert.equal(world.line(plan.nodes.Bridge,plan.nodes.Tunnel),false)
      plan.nodes.Tunnel[2]=-215
      assert.throws(()=>compile(plan,world),/blocked/)
    }else{
      const before=compile(read('tests/fixtures/e2m7-before-bridge.json'),world)
      const missed=(course:any)=>gaps(world,course).some((r:any)=>r.cells.some(([x,y,z]:number[])=>x===832&&y===1824&&z<0))
      assert.ok(missed(before))
      assert.ok(!missed(result))
      assert.throws(()=>compile({...plan,spawns:['Missing']},world),/Invalid spawn/)
      assert.throws(()=>compile({...plan,passThroughTextures:[]},world),/blocked/)
      const shared=Object.keys(plan.edges).find(key=>!plan.float.includes(key))!
      plan.edges[shared.split('>').reverse().join('>')]=plan.edges[shared].slice().reverse()
      assert.throws(()=>compile(plan,world),/Draw shared track once/)
    }
  })
}

test('Wuhu Island connects both starts, 22 laps and the upper and lower crossings',()=>{
  const plan=read('plans/WuhuIsland.json')
  const footprint=survey(read('surveys/WuhuIsland.mesh.json').triangles)
  const course=compile(plan,footprint)
  assert.deepEqual(course,read('routes/authored/WuhuIsland.json'))
  assert.equal(course.scene,'WiiSportsResort/WuhuIsland')
  assert.deepEqual(course.spawns,['Resort','Bridge'])
  assert.deepEqual(course.turns['Resort>Junction'],['Ridge','Tunnel'])
  assert.deepEqual(course.turns['North>Windmills'],['Meadow','Coast'])
  assert.ok(course.paths['Square>Viaduct'].at(-1)[1]>10)
  assert.ok(course.paths['Ferry>Basin'].every(p=>p[1]<1.2))
  assert.deepEqual(course.turns['Beach>Sandbar'],['Pool','Cove'])
  assert.deepEqual(course.turns['Junction>Ridge'],['Falls','Plateau'])
  assert.deepEqual(course.turns['Stream>Lake'],['Caldera','Castle'])
  assert.deepEqual(course.turns['Arch>Hollow'],['Pool Cave','Grotto'])
  assert.ok(course.paths['Cove>Pier'].every(p=>p[1]===36/32))
  assert.ok(course.paths['Caldera>Lava'].every(p=>p[1]>65))
  const forks=decisions(course)
  assert.equal(forks.length,66)
  assert.ok(forks.every(({arms})=>arms.every(({metres})=>metres<=560)))
  // Follow only the authored direction to check all original laps.
  const outbound=(id:string)=>course.nodes[id][2].filter((to:string)=>course.paths[id+'>'+to])
  const lengths:number[]=[]
  function ride(from:string,metres:number){
    for(const to of outbound(from)){
      const path=course.paths[from+'>'+to]
      const distance=metres+profile(path).metres
      for(const next of outbound(to)){
        assert.ok(course.turns[from+'>'+to].includes(next))
        assert.deepEqual(path.at(-1),course.paths[to+'>'+next][0])
      }
      for(const [x,h,z] of path) assert.ok(footprint.clear([-z*32,-x*32,h*32]))
      if(to===course.start) lengths.push(Math.round(distance))
      else ride(to,distance)
    }
  }
  ride(course.start,0)
  assert.deepEqual(lengths.sort((a,b)=>a-b),[
    326,446,1567,1839,1892,1921,1937,1938,1952,2020,2051,
    2130,2213,2243,2259,2304,2445,2527,2558,2812,2894,2925,
  ])
})

test('Tideline keeps survey metres independent of Snap rendering scale',()=>{
  const plan=read('plans/snap-beach.json')
  const world=survey(read('surveys/snap-beach.mesh.json').triangles)
  const course=compile(plan,world)
  assert.deepEqual(course,read('routes/authored/snap-beach.json'))
  assert.equal(course.scene,'snap/10')
  assert.equal(course.map,'snap-beach')
  assert.equal(course.units,100)
  assert.deepEqual(course.nodes.Palms[2],['Rail','Surf'])
  assert.equal(profile(course.paths['Inlet>Palms']).metres,24.66)
  assert.deepEqual(course.paths['Cape>Inlet'].at(-1),course.paths['Inlet>Palms'][0])
})

test('DS Peach Gardens joins both garden circuits at the palace steps',()=>{
  const plan=read('plans/gardens.json')
  const course=compile(plan,survey(read('surveys/gardens.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/gardens.json')))
  assert.equal(course.units,24)
  assert.deepEqual(course.nodes.Roses[2],['Terrace','Moat'])
  for(const approach of ['Court','Steps']) {
    assert.deepEqual(course.paths[approach+'>Landing'].at(-1),course.paths['Landing>Gallery'][0])
  }
  const court=course.paths['Court>Landing']
  const steps=course.paths['Steps>Landing']
  assert.ok(Math.abs(court.at(-1)[2]-court.at(-8)[2])<.1)
  assert.ok(Math.abs(steps.at(-1)[0]-steps.at(-8)[0])<.1)
  const wall=course.paths['Landing>Gallery'].filter(([x])=>x>=-25.5&&x<=-22.5)
  assert.ok(wall.length&&wall.every(([,y,z])=>y>66.15&&z<134))
  assert.deepEqual(course.paths['Gallery>Lawn'].at(-1),course.paths['Lawn>Roses'][0])
})

test('Lake Hylia separates the bridge deck from the water crossing',()=>{
  const plan=read('plans/hylia.json')
  const course=compile(plan,survey(read('surveys/hylia.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/hylia.json')))
  assert.equal(course.units,64)
  assert.deepEqual(course.nodes.Dock[2],['Channel','Lab'])
  const water=course.paths['Dock>Channel'].at(-1)!
  const bridge=course.paths['Lab>Stone']
  assert.ok(bridge.every(point=>point[1]>water[1]+2))
  assert.ok(bridge.some(([x,,z])=>Math.hypot(x-water[0],z-water[2])<2))
  assert.deepEqual(course.paths['Point>East'].at(-1),course.paths['East>Dock'][0])
})

test('Canal Run returns to the market from both waterfront branches',()=>{
  const plan=read('plans/plaza.json')
  const course=compile(plan,survey(read('surveys/plaza.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/plaza.json')))
  assert.deepEqual(course.nodes.Dock[2],['Canal','Pier'])
  for(const from of ['Square','Park'])
    assert.deepEqual(course.paths[from+'>Market'].at(-1),course.paths['Market>Sand'][0])
  assert.deepEqual(course.paths['Bend>Harbor'].at(-1),course.paths['Harbor>Dock'][0])
})

test('Hyrule Field links the ranch and meadow loops to the river climb',()=>{
  const plan=read('plans/field.json')
  const course=compile(plan,survey(read('surveys/field.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/field.json')))
  assert.equal(course.scene,'oot3d/spot00')
  assert.equal(course.units,64)
  assert.deepEqual(course.nodes.Trail[2],['Ranch','West'])
  for(const from of ['Ranch','Meadow'])
    assert.deepEqual(course.paths[from+'>Fork'].at(-1),course.paths['Fork>River'][0])
  assert.deepEqual(course.paths['River>Rise'].at(-1),course.paths['Rise>Gate'][0])
})

test('Lakeshire rejoins the wooded trail above the lake',()=>{
  const plan=read('plans/lakeshire.json')
  const course=compile(plan,survey(read('surveys/lakeshire.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/lakeshire.json')))
  assert.equal(course.units,1)
  assert.deepEqual(course.nodes.Village[2],['Quay','Orchard'])
  for(const from of ['Quay','Orchard'])
    assert.deepEqual(course.paths[from+'>Wood'].at(-1),course.paths['Wood>Shore'][0])
  assert.deepEqual(course.paths['Crossroads>Road'].at(-1),course.paths['Road>Span'][0])
})

test('Thunder Bluff connects the high court to both bridge pairs',()=>{
  const plan=read('plans/bluff.json')
  const course=compile(plan,survey(read('surveys/bluff.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/bluff.json')))
  assert.equal(course.units,1)
  assert.deepEqual(course.nodes.Ring[2],['Rim','Court'])
  for(const from of ['Rim','Court'])
    assert.deepEqual(course.paths[from+'>South'].at(-1),course.paths['South>Summit'][0])
  assert.deepEqual(course.paths['Pool>Pond'].at(-1),course.paths['Pond>Rise'][0])
})

test('Neon Mile joins the shopping streets and marina at the beach road',()=>{
  const plan=read('plans/vice.json')
  const course=compile(plan,survey(read('surveys/vice.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/vice.json')))
  assert.equal(course.scene,'GrandTheftAutoViceCity/0')
  assert.deepEqual(course.spawns,["Neon","Lights"])
  assert.equal(course.units,1)
  assert.deepEqual(course.nodes.Junction[2],['Arcade','Quay'])
  for(const from of ['Shops','Marina'])
    assert.deepEqual(course.paths[from+'>Bend'].at(-1),course.paths['Bend>Dunes'][0])
  assert.deepEqual(course.paths['Dunes>Neon'].at(-1),course.paths['Neon>Palms'][0])
})

test('Blossom Trail returns from the tiles and glen via the grove',()=>{
  const plan=read('plans/wood.json')
  const course=compile(plan,survey(read('surveys/wood.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/wood.json')))
  assert.equal(course.units,16)
  assert.deepEqual(course.nodes.Fork[2],['Petals','Knoll'])
  for(const from of ['Tiles','Glen'])
    assert.deepEqual(course.paths[from+'>Rise'].at(-1),course.paths['Rise>Grove'][0])
  assert.deepEqual(course.paths['Grove>Stone'].at(-1),course.paths['Stone>Fork'][0])
})

test('Everlook connects the pine trail and village square to the camp',()=>{
  const plan=read('plans/everlook.json')
  const course=compile(plan,survey(read('surveys/everlook.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/everlook.json')))
  assert.equal(course.units,1)
  assert.deepEqual(course.nodes.Fork[2],['Pines','Gate'])
  for(const from of ['Hill','Post'])
    assert.deepEqual(course.paths[from+'>Camp'].at(-1),course.paths['Camp>Snow'][0])
  assert.deepEqual(course.paths['Bend>Road'].at(-1),course.paths['Road>Fork'][0])
})

test('Pocket Town joins both shopping district loops at the market',()=>{
  const plan=read('plans/town.json')
  const course=compile(plan,survey(read('surveys/town.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/town.json')))
  assert.equal(course.scene,'katamari_damacy/lvl3')
  assert.equal(course.units,48)
  assert.deepEqual(course.nodes.Park[2],['Market','Bend'])
  for(const from of ['Park','Hill'])
    assert.deepEqual(course.paths[from+'>Market'].at(-1),course.paths['Market>Lane'][0])
  assert.deepEqual(course.paths['Market>Lane'].at(-1),course.paths['Lane>Park'][0])
})

test('Artisans connects the arch climb and hedge circuit to the pond',()=>{
  const plan=read('plans/artisans.json')
  const course=compile(plan,survey(read('surveys/artisans.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/artisans.json')))
  assert.equal(course.scene,'Spyro1/11')
  assert.equal(course.units,32)
  assert.deepEqual(course.nodes.Arch[2],['Hedges','Slope'])
  assert.deepEqual(course.nodes.Gate[2],['Path','Maze'])
  for(const from of ['Gate','Maze'])
    assert.deepEqual(course.paths[from+'>Path'].at(-1),course.paths['Path>Hedges'][0])
  assert.deepEqual(course.paths['Pond>Pavers'].at(-1),course.paths['Pavers>Arch'][0])
})

test('Geffen links both tower stairs to the outer market circuit',()=>{
  const plan=read('plans/geffen.json')
  const course=compile(plan,survey(read('surveys/geffen.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/geffen.json')))
  assert.equal(course.scene,'RagnarokOnline/geffen')
  assert.equal(course.units,8)
  assert.deepEqual(course.nodes.East[2],['Tower','Fountain'])
  assert.deepEqual(course.nodes.Tower[2],['Square','Fountain'])
  assert.equal(course.paths['East>Tower'][0][1]-course.paths['East>Tower'].at(-1)[1],5)
  for(const from of ['East','Tower'])
    assert.deepEqual(course.paths[from+'>Fountain'].at(-1),course.paths['Fountain>West'][0])
  assert.deepEqual(course.paths['South>Arcade'].at(-1),course.paths['Arcade>East'][0])
})

test('Snowmelt routes the creek through snow to the rainbow or lagoon',()=>{
  const plan=read('plans/timber.json')
  const course=compile(plan,survey(read('surveys/timber.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/timber.json')))
  assert.equal(course.scene,'DiddyKongRacing/0')
  assert.equal(course.units,48)
  assert.deepEqual(course.nodes.Creek[2],['Ice','Arch'])
  assert.deepEqual(course.nodes.Snow[2],['Falls','Rainbow'])
  for(const from of ['Creek','Rainbow'])
    assert.deepEqual(course.paths[from+'>Arch'].at(-1),course.paths['Arch>Log'][0])
  assert.deepEqual(course.paths['Return>Bend'].at(-1),course.paths['Bend>Creek'][0])
})

test('Autumn Camp rejoins below the treehouse on both cabin loops',()=>{
  const plan=read('plans/cabins.json')
  const course=compile(plan,survey(read('surveys/cabins.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/cabins.json')))
  assert.equal(course.scene,'psychonauts/CAKC')
  assert.equal(course.units,96)
  assert.deepEqual(course.nodes.Cabins[2],['Roots','Porch'])
  for(const from of ['Cabins','Porch'])
    assert.deepEqual(course.paths[from+'>Roots'].at(-1),course.paths['Roots>Tree'][0])
  assert.deepEqual(course.paths['Steps>Pines'].at(-1),course.paths['Pines>Cabins'][0])
})

test('Hill Streets joins both downhill choices before the southern crossing',()=>{
  const plan=read('plans/shibuya.json')
  const course=compile(plan,survey(read('surveys/shibuya.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/shibuya.json')))
  assert.equal(course.scene,'JetSetRadio/Stage1')
  assert.equal(course.units,8)
  assert.deepEqual(course.nodes.Signs[2],['Lane','Crossing'])
  for(const from of ['Lane','Corner'])
    assert.deepEqual(course.paths[from+'>Shops'].at(-1),course.paths['Shops>South'][0])
  assert.deepEqual(course.paths['Climb>Slope'].at(-1),course.paths['Slope>Signs'][0])
})

test('Lantern Walk joins both plaza paths before the terrace climb',()=>{
  const plan=read('plans/lantern.json')
  const course=compile(plan,survey(read('surveys/lantern.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/lantern.json')))
  assert.equal(course.scene,'kh/tw00_01')
  assert.equal(course.units,64)
  assert.deepEqual(course.nodes.Beds[2],['Gate','Market'])
  for(const from of ['Beds','Gate'])
    assert.deepEqual(course.paths[from+'>Market'].at(-1),course.paths['Market>Steps'][0])
  assert.deepEqual(course.paths['Ledge>Alley'].at(-1),course.paths['Alley>Beds'][0])
})

test('Castle Road rejoins the lake road before the waterfall climb',()=>{
  const plan=read('plans/holiday.json')
  const course=compile(plan,survey(read('surveys/holiday.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/holiday.json')))
  assert.equal(course.scene,'Pilotwings64/0:0')
  assert.equal(course.units,50)
  assert.deepEqual(course.nodes.Bridge[2],['Fair','Junction'])
  for(const from of ['Bridge','Fair'])
    assert.deepEqual(course.paths[from+'>Junction'].at(-1),course.paths['Junction>Ridge'][0])
  assert.deepEqual(course.paths['Golf>Bend'].at(-1),course.paths['Bend>Bridge'][0])
})

test('Ember Path rejoins the bridge and shrine at the lava tunnel',()=>{
  const plan=read('plans/crater.json')
  const course=compile(plan,survey(read('surveys/crater.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/crater.json')))
  assert.equal(course.scene,'Spyro3/104')
  assert.equal(course.units,32)
  assert.deepEqual(course.nodes.Fork[2],['Span','Shrine'])
  for(const from of ['Span','Shrine'])
    assert.deepEqual(course.paths[from+'>Grotto'].at(-1),course.paths['Grotto>Glow'][0])
  assert.deepEqual(course.paths['Arch>Pass'].at(-1),course.paths['Pass>Fork'][0])
})

test('Grand Staircase connects both mansion wings and both stair directions',()=>{
  const plan=read('plans/manor.json')
  const course=compile(plan,survey(read('surveys/manor.mesh.json').triangles))
  assert.equal(JSON.stringify(course),JSON.stringify(read('routes/authored/manor.json')))
  assert.equal(course.scene,'luigis_mansion/map2')
  assert.equal(course.units,80)
  assert.deepEqual(course.turns['Hall>Wings'],['Kitchen','Dance'])
  assert.deepEqual(course.turns['Hall>Foyer'],['East','West'])
  assert.equal(Object.keys(course.turns).length,26)
  for(const from of ['East','West'])
    assert.deepEqual(course.turns[from+'>Foyer'],['Hall'])
})

for(const [id,expected] of [
  ['e1m1',[3,5,6]],
  ['e2m7',[1,2,3,21,31,39,54,66]],
  ['dm3',[]],
] as const){
  const file='public/data/Quake/id1/maps/'+id+'.bsp'
  test(id+' opens only moving brushes crossing the ride',{skip:!existsSync(file)},async()=>{
    const {hull}=await import('../src/game/hull.mjs')
    const b=readFileSync(file)
    const world=hull(new DataView(b.buffer,b.byteOffset,b.byteLength))
    assert.deepEqual(world.blockers(read('routes/authored/'+id+'.json').paths),expected)
    assert.deepEqual(world.blockers({}),[])
  })
}
