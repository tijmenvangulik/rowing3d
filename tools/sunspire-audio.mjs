// Synthesize local ambience from filtered noise and decaying partials.
// Regenerate with Node 24 and FFmpeg. No recordings or external sound packs.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
const rate=24000,tau=Math.PI*2
let seed=9001
function random(){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return seed/4294967296
}
function save(name,data,rms) {
  const energy=data.reduce((s,x)=>s+x*x,0)
  const gain=rms/Math.sqrt(energy/data.length)
  for(let i=0;i<data.length;i++)data[i]=Math.tanh(data[i]*gain)
  const dir=mkdtempSync(tmpdir()+'/sunspire-')
  const input=dir+'/samples.raw'
  writeFileSync(input,Buffer.from(data.buffer))
  try {
    execFileSync('ffmpeg',['-loglevel','error','-y','-f','f32le','-ar',String(rate),'-ac','1','-i',input,
    '-c:a','libvorbis','-q:a','4','public/sounds/sunspire-'+name+'.ogg'])
  } finally {
    unlinkSync(input)
    rmdirSync(dir)
  }
}
function noise(name,seconds,cutoff,envelope,rms) {
  const data=new Float32Array(rate*seconds)
  let low=0,slow=0
  for(let i=0;i<data.length;i++){
    const t=i/rate
    low+=cutoff*(random()*2-1-low)
    slow+=.017*(low-slow)
    const edge=Math.min(1,i/700,(data.length-i)/700)
    data[i]=edge*(low-slow)*envelope(t)
  }
  save(name,data,rms)
}
noise('surf',16,.23,t=>.15+(.5+.5*Math.cos(tau*t/4+.55*Math.sin(tau*t/16)))**2,.037)
noise('wind',16,.035,t=>.55+.25*Math.cos(tau*t/8)+.2*Math.sin(tau*3*t/16),.031)
noise('falls',8,.44,t=>.84+.12*Math.cos(tau*t/4)+.04*Math.sin(tau*3*t),.038)
noise('oar',1.1,.31,t=>(1-Math.exp(-50*t))*Math.exp(-5*t)*(.7+.3*Math.sin(22*t)),.043)
const drops=new Float32Array(16*rate)
for(let i=0;i<28;i++){
  const start=Math.floor(random()*drops.length),f=425+random()*620,amp=.25+.75*random()
  for(let echo=0;echo<6;echo++)for(let j=0;j<rate;j++){
    const t=j/rate,phase=tau*f*(t-.005*(1-Math.exp(-30*t)))
    drops[(start+j+echo*4101)%drops.length]+=amp*.46**echo*Math.sin(phase)*Math.exp(-19*t)*(1-Math.exp(-300*t))
  }
}
save('drops',drops,.016)
