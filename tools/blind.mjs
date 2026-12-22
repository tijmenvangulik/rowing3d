// Build a standalone design brief with no plan, labels or prior route data.
import {copyFileSync,mkdirSync,mkdtempSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {level} from './levels.mjs'

const map=process.argv[2]
const mesh=level(map)
const dir=mkdtempSync(join(tmpdir(),'route-survey-'))
for(const sub of ['plans','tools','src/game']) mkdirSync(join(dir,sub),{recursive:true})
for(const file of ['plans/AGENTS.md','src/game/survey.mjs','tools/plan.mjs','tools/floor.mjs','tools/gaps.mjs','tools/routeReview.mjs','tools/clearance.mjs'])
  copyFileSync(file,join(dir,file))
writeFileSync(join(dir,'triangles.json'),JSON.stringify(Array.from(mesh.triangles())))
writeFileSync(join(dir,'world.mjs'),`import {survey} from './src/game/survey.mjs'
import {readFileSync} from 'node:fs'
export const world=survey(JSON.parse(readFileSync(new URL('./triangles.json',import.meta.url))))
`)
writeFileSync(join(dir,'review.mjs'),`import {world} from './world.mjs'
import {compile,profile} from './tools/plan.mjs'
import {cameraRisks} from './tools/clearance.mjs'
import {decisions} from './tools/routeReview.mjs'
import {gaps} from './tools/gaps.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
const plan=JSON.parse(readFileSync('plans/${map}.json'))
const course=compile(plan,world)
for(const r of cameraRisks(world,course,plan)) console.log('Check seated clearance',r.edge,r.from,r.to,r.eye,r.side)
console.dir(decisions(course),{depth:null})
for(const [edge,path] of Object.entries(course.paths)) console.log(edge,profile(path))
for(const {cells,...r} of gaps(world,course)) console.log(r)
writeFileSync('course.json',JSON.stringify(course))
`)
writeFileSync(join(dir,'README.md'),`Read plans/AGENTS.md. Open views/all.png and every height layer.
Compare possible layouts by eye before choosing one. Use world.mjs for
mesh sections with world.surfaces(x,y), world.clear(point) and world.line(a,b).
Write plans/${map}.json with map "${map}", lowercase id, name, start, spawns,
nodes, edges and junctions. Run node review.mjs. Report omissions and
uncertain transitions so the reviewer can inspect them in the viewer.

Coordinates are Z up at 32 units per metre. Nodes are [x,y,eyeZ] hints
46 units above the floor. Each edge key "A>B" has intermediate [x,y]
bends only. The compiler rounds corners and samples the floor.
Each three-way junction maps to [stem,left,right] in approach order.
Other nodes have two neighbours. Spawn heading follows the first
neighbour. Choose approaches with time to lean, typically 8–18 m.
List deliberate height exceptions in float and give these edges
[x,y,eyeZ] bends. Use avoidTextures and passThroughTextures only with
visual evidence. Read tools/plan.mjs for the precise format.
`)
execFileSync(process.execPath,['tools/scout.mjs','overhead',map],{
  env:{...process.env,OUT:join(dir,'views'),CLEAN:'1',DRAFT:'',BEFORE:''},stdio:'inherit'
})
console.log(dir)
