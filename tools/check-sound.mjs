// Exercise real browser decoding, playback and mute without loading external maps.
import { sunspire } from '../src/game/sunspire.ts'
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { globSync,readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read=file=>JSON.parse(readFileSync(file,'utf8'))
const courses=[sunspire,...globSync('routes/**/*.json').map(read)]
const browser=await chromium.launch({
  executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
  chromiumSandbox:true
})
try {
  const page=await browser.newPage()
  page.on('pageerror',console.error)
  page.on('console',m=>{if(m.type()==='warning') console.warn(m.text())})
  await page.route('**/check.html',route=>route.fulfill({contentType:'text/html',body:readFileSync('index.html','utf8').replace(/<script.*?<\/script>/g,'')}))
  for(const file of globSync('soundtracks/*.json')) {
    const mix=read(file)
    const course=courses.find(c=>c.scene===mix.scene)
    assert.ok(course,file)
    await page.goto(new URL('/check.html',process.env.BASE??'http://127.0.0.1:5173/').href)
    await page.evaluate(async ({mix,course})=>{
      const {Sound}=await import('/src/game/sound.ts')
      const {Tuning}=await import('/src/tuning.ts')
      window.tuning=new Tuning()
      tuning.setCourseMusic(mix.music)
      window.sound=new Sound(mix.tracks,course.nodes,document.querySelector('#sound'),mix.music,tuning.values.musicPercent)
      const [x,y]=course.nodes[course.start]
      const height=Object.entries(course.paths??{}).find(([key])=>key.startsWith(course.start+'>'))?.[1][0][1]??1
      tuning.onMusicChange=(file,percent)=>sound.setMusic(file,percent)
      setInterval(()=>{
        sound.update(true,x,y,height)
      },50)
    },{mix,course})
    await page.keyboard.press('Space')
    await page.waitForFunction(n=>sound.channels.length===n && sound.context.state==='running',mix.tracks.length,{timeout:10000})
    await page.evaluate(()=>{
      const meter=sound.context.createAnalyser()
      sound.master.connect(meter)
      const data=new Float32Array(meter.fftSize)
      window.audible=()=>{
        meter.getFloatTimeDomainData(data)
        return data.some(v=>Math.abs(v)>.0001)
      }
    })
    await page.waitForFunction(()=>audible())
    if(file.endsWith('hylia.json')) {
      await page.click('#settings')
      const selector=page.locator('#sim-musicChoice')
      await selector.selectOption({label:'Carefree'})
      await page.waitForFunction(()=>sound.music.currentTime>0)
      assert.equal(await page.textContent('#music-title'),'Carefree')
      await page.evaluate(()=>tuning.load())
      assert.equal(await selector.evaluate(s=>s.selectedOptions[0].text),'Carefree')
      await selector.selectOption({label:'Frost Waltz'})
      await page.waitForFunction(()=>sound.music.currentSrc.endsWith('/frost-waltz.ogg') && sound.music.currentTime>0)
      await selector.selectOption({label:'Off'})
      await page.waitForFunction(()=>sound.music.paused && !sound.music.hasAttribute('src') && audible())
      await selector.selectOption('0')
      await page.keyboard.press('Escape')
    }
    if(mix.music) {
      // A running media clock alone doesn't prove the music reaches the mix.
      await page.evaluate(()=>{
        const meter=sound.context.createAnalyser()
        sound.musicGain.connect(meter)
        const data=new Float32Array(meter.fftSize)
        window.musicAudible=()=>{
          meter.getFloatTimeDomainData(data)
          return data.some(v=>Math.abs(v)>.001)
        }
      })
      await page.waitForFunction(()=>musicAudible() && sound.master.gain.value>.99)
      if(file.endsWith('hylia.json')) {
        for(const track of read('src/game/music.json')) {
          await page.evaluate(name=>tuning.setCourseMusic(name),track.file)
          await page.waitForFunction(name=>sound.music.currentSrc.endsWith('/'+name)
            && sound.music.currentTime>.1 && musicAudible(),track.file)
        }
        await page.evaluate(name=>tuning.setCourseMusic(name),mix.music)
      }
      await page.click('#settings')
      const slider=page.locator('#sim-musicPercent')
      await slider.press('Home')
      await page.waitForFunction(()=>sound.music.paused && sound.musicGain.gain.value<.001 && audible())
      await slider.press('End')
      await page.waitForFunction(()=>sound.musicGain.gain.value>.99 && !sound.music.paused)
      await page.evaluate(()=>tuning.load())
      assert.equal(await slider.inputValue(),'100')
      await page.click('#defaults')
      assert.equal(await slider.inputValue(),'30')
      await page.keyboard.press('Escape')
    }
    await page.click('#sound')
    await page.waitForFunction(()=>sound.master.gain.value<.001 && !audible())
    await page.click('#sound')
    await page.waitForFunction(()=>sound.master.gain.value>.99 && audible())
    assert.equal(await page.evaluate(()=>sound.channels.length),mix.tracks.length)
    console.log(file,'OK')
  }
} finally {
  await browser.close()
}
