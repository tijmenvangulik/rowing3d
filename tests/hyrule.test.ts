import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { circuit, links, passage, ports } from '../src/game/hyrule.ts'

test('all Hyrule landings are real scenes with two-way routes',()=>{
  const source=readFileSync('src/noclip/OcarinaOfTime3D/oot3d_scenes.ts','utf8')
  for(const [a,b] of links) {
    assert.ok(ports[a] && ports[b])
    assert.deepEqual(passage(a,b),[b])
    assert.deepEqual(passage(b,a),[a])
  }
  for(const id of Object.keys(ports)) {
    assert.match(source,new RegExp('new SceneDesc\\(["\']'+id+'["\']'))
    assert.ok(!id.endsWith('_dd'))
    for(const end of Object.keys(ports)) {
      const path=[id,...passage(id,end)]
      assert.equal(path.at(-1),end)
      assert.equal(new Set(path).size,path.length)
    }
  }
})

const read=(path:string)=>JSON.parse(readFileSync(path,'utf8'))

for(const id of Object.keys(ports)) test(ports[id][0]+' has a continuous ride from every entrance',()=>{
  const map=id==='spot00'?'field':id==='spot06'?'hylia':undefined
  const plan=read('plans/hyrule/'+id+'.json')
  const c=circuit(id,plan,map?read('routes/authored/'+map+'.json'):undefined)
  const neighbors=links.flatMap(([a,b])=>a===id?[b]:b===id?[a]:[])
  assert.deepEqual(Object.keys(c.portals!).sort(),neighbors.sort())
  assert.equal(c.nodes[c.start][2].length,1)
  const path=(from:string,to:string)=>c.paths![from+'>'+to]??c.paths![to+'>'+from].slice().reverse()
  const start=c.start+'>'+c.nodes[c.start][2][0]
  const riding=new Set([start])
  const canReturn=new Set([start])
  for(const key of riding) {
    const [from,to]=key.split('>')
    const p=path(from,to)
    assert.ok(p.length>=2 && p.every(point=>point.length===3 && point.every(Number.isFinite)),key)
    for(let i=1;i<p.length;i++) assert.notDeepEqual(p[i],p[i-1],key)
    const exits=c.turns![key]
    assert.ok(exits.length>0 && exits.length<=2,key)
    for(const next of exits) {
      assert.ok(c.nodes[to][2].includes(next),key)
      assert.deepEqual(p.at(-1),path(to,next)[0],key)
      if(!c.portals![to]) assert.notEqual(from,next,key)
      if(!c.portals![to] && !c.portals![next]) riding.add(to+'>'+next)
    }
  }
  // Check the reverse graph too. A portal may never be required to escape a subloop.
  for(const target of canReturn) for(const key of riding) {
    if(c.turns![key].some(n=>key.split('>')[1]+'>'+n===target)) canReturn.add(key)
  }
  assert.deepEqual(canReturn,riding)
  for(const dest of neighbors) {
    const fork=c.nodes[dest][2][0]
    const onward=c.through![fork]
    assert.ok(riding.has(fork+'>'+onward),dest)
    assert.deepEqual(c.turns![dest+'>'+fork],[onward])
    assert.ok([...riding].some(k=>k.endsWith('>'+fork)&&c.turns![k].includes(dest)),dest)
    assert.ok(c.turns![fork+'>'+dest].includes(fork))
    assert.deepEqual(path(dest,fork),path(fork,dest).slice().reverse())
  }
  for(const key of Object.keys(c.turns!)) {
    const [from,to]=key.split('>')
    if(!c.portals![from]&&!c.portals![to]) assert.ok(riding.has(key),key)
  }
})

test('landmark approaches stay on the visible route',()=>{
  const paths=(id:string)=>read('plans/hyrule/'+id+'.json').paths as Record<string,number[][]>
  const field=paths('spot00')
  const near=(p:number[][],x:number,z:number,r=.35)=>p.some(([u,,v])=>Math.hypot(u-x,v-z)<r)
  assert.ok(field['Town>market_day'].every(([x,y])=>Math.abs(x)<.1 && Math.abs(y-1.16)<.05))
  for(const [x,z] of [[28.8,14.23],[30.24,12.79],[31.68,11.35]])
    assert.ok(near(field['Village>spot01'],x,z),'missed Kakariko bridge deck')
  const network=circuit('spot00',read('plans/hyrule/spot00.json'),read('routes/authored/field.json'))
  assert.deepEqual(network.turns!['Fork>Crossroads'],['Rise','Wood'])
  assert.ok(near(network.paths!['West>Valley'],-94,130.4,.6),'missed the opening between fenced banks')
  assert.ok(near(field['Riverbank>spot03'],77,64,.6),'missed the river channel')
  assert.ok(near(paths('spot01')['Square>Stairs'],-3.46,-3.67))
  assert.ok(near(paths('spot15')['Slope>Moat'],10,18.86))
  const ranch=paths('spot20')
  assert.ok(near(ranch['Bend>Infield'],-3.47,-23.65),'missed the ranch arch')
  assert.ok(ranch['Bend>Infield'].every(([,y])=>Math.abs(y-1.156)<.05))
  assert.ok(ranch['Infield>South'].some(([,y])=>y>3))
  const deck=paths('ganon_tou')['Bridge>Keep']
  for(const [x,y,z] of [[1.42,22.41,23.04],[-4.73,26.47,12.03]])
    assert.ok(deck.some(([a,b,c])=>Math.hypot(a-x,b-y,c-z)<.45),'missed the castle span')
  assert.ok(near(paths('spot16')['Pass>Summit'],-1.7,-57,.5),'left the trail before the climbing wall')
  const hylia=paths('spot06')
  const falls=hylia['Canyon>spot09']
  assert.ok(falls.some(([x,y])=>x<-62&&y>-12.2),'missed the upper waterfall lip')
  const dive=hylia['Dive>spot07']
  assert.ok(dive.some(([x,y,z])=>Math.abs(x+14.31)<.3&&z<57.45&&y<-23.2),'missed the submerged door')
  const lake=field['Lake>spot06']
  assert.ok(near(lake,-75,211.1))
  assert.ok(lake.every(([x,,z])=>z-212.87-(x+76)*.57 < -1.5),'passed the Lake fence')
  assert.ok(near(paths('spot01')['Lookout>spot16'],1.37,-21.5),'missed mountain gate')
  assert.ok(paths('spot02')['North>Stone'].every(([x])=>Math.abs(x-.76)<.3),'missed cemetery aisle')
  assert.ok(near(paths('spot16')['Cave>Trail'],-26.7,9,.5),'missed switchback')
  const woods=paths('spot10')
  assert.deepEqual(Object.keys(woods).map(k=>k.split('>')[1]).filter(k=>ports[k]).sort(),
    ['spot03','spot04','spot05','spot18'])
})
