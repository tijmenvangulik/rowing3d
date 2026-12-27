// Measure each loop once, then apply the same spatial gains as the player.
import { sunspire } from '../src/game/sunspire.ts'
import {spawnSync} from 'node:child_process'
import {globSync,readFileSync} from 'node:fs'
import {level} from '../src/game/sound.ts'

const read=file=>JSON.parse(readFileSync(file,'utf8'))
const courses=[sunspire,...globSync('routes/**/*.json').map(read)]
const measured=new Map()
function loudness(file) {
  if(!measured.has(file)) {
    const report=spawnSync('ffmpeg',['-nostats','-hide_banner','-i','public/sounds/'+file,
      '-af','loudnorm=print_format=json','-f','null','-'],{encoding:'utf8',stdio:['ignore','pipe','pipe']})
    if(report.status!==0) throw report.error??Error(report.stderr)
    const stats=JSON.parse(report.stderr.slice(report.stderr.lastIndexOf('{'),report.stderr.lastIndexOf('}')+1))
    measured.set(file,Number(stats.input_i))
  }
  return measured.get(file)
}

for(const path of globSync('soundtracks/*.json')) {
  const mix=read(path)
  const course=courses.find(c=>c.scene===mix.scene)
  const loops=mix.tracks.filter(t=>!t.event)
  console.log(course.name,'— estimated LUFS per layer at each node')
  console.log('Node',...loops.map(t=>t.file))
  for(const [id,[x,north]] of Object.entries(course.nodes)) {
    const height=Object.entries(course.paths??{}).find(([edge])=>edge.startsWith(id+'>'))?.[1][0][1]??1
    console.log(id,...loops.map(t=>{
      const gain=level(t,course.nodes,x,north,height)
      return gain>0?(loudness(t.file)+20*Math.log10(gain)).toFixed(1):'-'
    }))
  }
  // Ignore the outer fade where the birds deliberately disappear.
  const birds=loops.find(t=>t.file==='forest_birds.ogg')
  const sea=loops.find(t=>t.file==='sea.ogg')
  if(birds && sea) {
    let minimum=Infinity, location=''
    for(const [edge,points] of Object.entries(course.paths??{})) {
      for(const [x,y,z] of points) {
        const birdGain=level(birds,course.nodes,x,-z,y)
        const seaGain=level(sea,course.nodes,x,-z,y)
        if(birdGain<birds.gain*.75 || !seaGain) continue
        const gap=loudness(birds.file)-loudness(sea.file)+20*Math.log10(birdGain/seaGain)
        if(gap<minimum) {
          minimum=gap
          location=edge
        }
      }
    }
    if(location) console.log('Minimum birds over sea at ≥75% bird gain:',minimum.toFixed(1),'LU on',location)
  }
}
