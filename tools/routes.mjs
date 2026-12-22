// Inspect routes using the static mesh. No browser, renderer, or network required.
import { existsSync, readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { compile, profile } from './plan.mjs'
import { gaps } from './gaps.mjs'
import { maps,level } from './levels.mjs'
import { cameraRisks } from './clearance.mjs'
import { decisions,overlap } from './routeReview.mjs'
import { join } from 'node:path'
const out='routes/authored'
const [cmd='list',map]=process.argv.slice(2)
function audit(id,data,course,plan) {
  const risks=cameraRisks(data,course,plan)
  console.log(id,risks.length,'camera clearance flags')
  for(const [i,r] of risks.entries())
    console.log('C'+(i+1),r.edge,r.from+'–'+r.to+' m',r.side,r.allowed?'intentional crossing':'review',
      'http://127.0.0.1:5173/?'+(cmd==='plan'?'draft='+id+'&':'')+'edge='+encodeURIComponent(r.edge)+'&at='+r.at+'#'+course.scene)

  for(const {approach,arms} of decisions(course)){
    for(const {exit,angle,next,metres} of arms) {
      const warning=metres<8 || Math.abs(angle)>90
      console.log(warning?'REVIEW':'      ',approach,'→',exit,angle+'° ·',metres+' m until next choice at',next)
    }
  }
  console.log('Open and review each PNG after running node tools/scout.mjs overhead '+id)
  for(const spawn of course.spawns){
    const to=course.nodes[spawn][2][0],edge=spawn+'>'+to
    const d=profile(course.paths[edge]??course.paths[to+'>'+spawn]).metres
    console.log(spawn,'→',to,d+' m',course.turns?.[edge]?.length===2?'to fork':'· review distance to first fork')
  }
  const regions=gaps(data,course)
  console.log(id,regions.length,'off-trail regions to review. Run node tools/scout.mjs gaps '+id)
  for(const r of regions.slice(0,5)) console.log(r.distanceMetres+' m from trail · node tools/scout.mjs look '+id+' '+r.from.join(' ')+' '+r.yaw)
}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
if(['gaps','clearance'].includes(cmd) && maps.includes(map)) {
  const data=level(map)
  const plan=process.env.DRAFT?JSON.parse(readFileSync(join('scout',map,'draft.json'))).plan:JSON.parse(readFileSync('plans/'+map+'.json','utf8'))
  const course=compile(plan,data)
  if(cmd==='clearance') {
    if(process.argv[4]) plan.camera={...plan.camera,side:Number(process.argv[4])}
    console.log(JSON.stringify(cameraRisks(data,course,plan),null,2))
  } else {
    const results=gaps(data,course)
    console.log(JSON.stringify(results.map(({cells,...r})=>({...r,areaMetres2:cells.length/4})),null,2))
  }
} else if(cmd==='plan'||cmd==='publish') {
  const publishing=cmd==='publish'
  if(publishing&&!maps.includes(map)) throw Error('Select an installed map')
  const staged=publishing?JSON.parse(readFileSync(join('scout',map,'draft.json'))):null
  const plan=publishing?staged.plan:JSON.parse(readFileSync(map,'utf8'))
  if(!maps.includes(plan.map)||publishing&&map!==plan.map) throw Error('Missing or mismatched map')
  const data=level(plan.map)
  const course=compile(plan,data)
  const dir=join('scout',plan.map)
  const saved=join(out,plan.map+'.json')
  const reference=process.argv[4]??saved
  if(!publishing && existsSync(reference))
    console.log(overlap(course,JSON.parse(readFileSync(reference)))+'% of track within 1 m of '+reference)
  audit(plan.map,data,course,plan)
  if(publishing){
    if(JSON.stringify(course)!==JSON.stringify(staged.course)) throw Error('Mesh or compiler changed. Review again.')
    const review=readFileSync(join(dir,'review.md'),'utf8')
    const thumbnail=readFileSync(join(dir,'thumbnail.jpg'))
    if(!review.trim()||!thumbnail.length) throw Error('Complete visual review and choose a thumbnail')
    mkdirSync(out,{recursive:true})
    mkdirSync('public/thumbnails',{recursive:true})
    writeFileSync(join('plans',map+'.json'),staged.source)
    writeFileSync(join('plans',map+'-review.md'),review)
    writeFileSync(join('public/thumbnails',map+'.jpg'),thumbnail)
    writeFileSync(saved,JSON.stringify(course)+'\n')
  }else{
    mkdirSync(dir,{recursive:true})
    writeFileSync(join(dir,'draft.json'),JSON.stringify({plan,course,source:readFileSync(map,'utf8')}))
    console.log('Draft only. Review with DRAFT=1 node tools/scout.mjs overhead '+plan.map)
    for(const [edge,path] of Object.entries(course.paths)) {
      console.log(edge,profile(path))
      console.log('http://127.0.0.1:5173/?draft='+plan.map+'&edge='+encodeURIComponent(edge)+'#'+course.scene)
    }
  }
} else if(cmd==='section') {
  const args=process.argv.slice(4).map(Number)
  if(!maps.includes(map) || ![2,4,5].includes(args.length) || !args.every(Number.isFinite))
    throw Error('Use section MAP X Y [X2 Y2 [STEP]]')
  const [x,y,x2=x,y2=y,step=32]=args
  const count=Math.ceil(Math.hypot(x2-x,y2-y)/step)
  if(step<=0 || count>4096) throw Error('Use a positive step and at most 4096 intervals')
  const data=level(map)
  for(let i=0;i<=count;i++) {
    const [a,b]=mix([x,y],[x2,y2],i/(count||1))
    console.log(JSON.stringify({x:a,y:b,openZ:data.column(a,b),surfaces:data.surfaces(a,b)}))
  }
} else if(cmd==='list') console.log(maps.join('\n'))
else if(cmd==='inspect' && maps.includes(map)) {
  const {bounds}=level(map)
  console.log(JSON.stringify({id:map,bounds}))
} else if(cmd==='check' && map) {
  const plans=readdirSync('plans').filter(n=>n.endsWith('.json') && (map==='all'||n===map+'.json'))
  if(!plans.length) throw Error('No plan for '+map)
  for(const name of plans) {
    const plan=JSON.parse(readFileSync(join('plans',name),'utf8'))
    if(name!==plan.map+'.json'||!maps.includes(plan.map)) throw Error('Missing or mismatched mesh for '+name)
    const data=level(plan.map)
    const course=compile(plan,data)
    audit(plan.map,data,course,plan)
    const saved=JSON.parse(readFileSync(join(out,name),'utf8'))
    if(JSON.stringify(saved)!==JSON.stringify(course)) throw Error('Review and publish plans/'+name)
    readFileSync('public/thumbnails/'+plan.map+'.jpg')
    console.log(plan.map,Object.keys(course.paths).length,'edges checked')
  }
} else throw Error('Use list, clearance MAP [SIDE_METRES], gaps MAP, inspect MAP, section MAP X Y [X2 Y2 [STEP]], plan FILE [REFERENCE], publish MAP or check MAP|all')
