// Smoke-test the local production build, including obsolete bookmarks.
import { existsSync,readdirSync } from 'node:fs'
import { preview } from 'vite'
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const originals=process.argv.includes('--originals')
const outDir=originals?'dist-originals':'dist'
assert.equal(existsSync(outDir+'/data'),false)
if(originals) assert.equal(readdirSync(outDir+'/thumbnails').length,8)
let remote=false
const requests=[]
const server=await preview({configFile:false,base:process.env.VITE_BASE_PATH??'/',build:{outDir},preview:{host:'127.0.0.1',port:0}})
let browser
try {
  const origin=server.resolvedUrls.local[0]
  browser=await chromium.launch({
    executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
    args:['--enable-unsafe-swiftshader'],
  })
  const page=await browser.newPage({viewport:{width:720,height:440}})
  const errors=[]
  await page.addInitScript(()=>localStorage.setItem('sound','off'))
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(!r.ok()&&r.status()!==304)errors.push(r.url())})
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(url.startsWith(origin))return route.continue()
    if(remote && new URL(url).origin==='https://z.noclip.website') {
      requests.push(url)
      return route.continue()
    }
    errors.push(url)
    return route.abort()
  })
  const home=async()=>page.waitForFunction(()=>window.main?.viewer.scene?.pilot?.voyage?.from==='Haven',null,{timeout:60000})
  const catalog=page.locator('#entries [data-scene="WiiSportsResort/WuhuIsland"]')
  const toggle=async()=>{
    await page.click('#map')
    await page.fill('#search','testmaps')
    await Promise.all([page.waitForEvent('load'),page.press('#search','Enter')])
    await home()
  }
  if(originals) await page.addInitScript(()=>sessionStorage.setItem('rowing.testMaps','1'))
  await page.goto(origin)
  await home()
  const scenes=await page.locator('#entries [data-game="Stillwater"]').evaluateAll(btns=>btns.map(b=>b.dataset.scene))
  assert.deepEqual(scenes,['Aurora','Sunspire','CoralBay','Copper','Lanterns','Crownmere','Meridian','Monsoon'].map(id=>'Stillwater/'+id))
  assert.equal(await page.locator('#entries [data-game="Canals"]').count(),0)
  assert.equal(await page.locator('#entries button').count(),8)
  assert.equal(await page.locator('#atlas').count(),0)
  assert.equal(await page.isVisible('#atlas-button'),false)
  assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('testScenes'))),false)
  await page.click('#map')
  for(const scene of scenes){
    await page.locator('#entries [data-scene="'+scene+'"]').click()
    assert.ok(await page.isVisible('#flavour'))
    assert.ok((await page.textContent('#flavour')).trim())
    await page.waitForFunction(id=>{
      const photo=document.querySelector('#thumbnail')
      return photo.currentSrc.endsWith('/'+id+'.jpg')&&photo.complete&&photo.naturalWidth>0
    },scene.split('/')[1])
    assert.ok(await page.locator('#spawn option').count()>1)
  }
  for(const old of ['Stillwater/Frostwater','Canals/ember','Canals/tidal','WiiSportsResort%2FWuhuIsland;camera','oot3d/spot00']){
    await page.goto(origin+'?spawn=Dock&seed=112#'+old,{waitUntil:'commit'})
    await page.waitForURL('**/#Stillwater/Aurora',{timeout:60000})
    await home()
  }
  if(!originals) {
    await toggle()
    assert.equal(await catalog.count(),1)
    assert.equal(await page.locator('#atlas-button').count(),0)
    await page.click('#map')
    assert.equal(await page.locator('#sets span').first().textContent(),'Stillwater')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    assert.equal(await page.textContent('#picker-title'),'Hyrule')
    const stops=page.locator('#entries [data-game="oot3d"]:visible')
    assert.equal(await stops.count(),22)
    await page.locator('#entries [data-scene="oot3d/spot04"]').click()
    assert.equal(await page.isVisible('#thumbnail'),false)
    await page.getByRole('button',{name:'Lost Woods',exact:true}).click()
    assert.equal(await page.locator('#entries [aria-pressed=true]').getAttribute('data-scene'),'oot3d/spot10')
    await page.keyboard.press('Escape')
    await page.waitForSelector('#sets:visible')
    await page.fill('#search','Wuhu')
    await catalog.click()
    assert.equal(await page.isVisible('#flavour'),false)
    assert.equal(await page.textContent('#flavour'),'')
    await page.waitForFunction(()=>document.querySelector('#thumbnail').currentSrc.endsWith('/WuhuIsland.jpg') && document.querySelector('#thumbnail').naturalWidth>0)
    assert.ok(await page.locator('#spawn option').count()>1)
    await page.click('#close')
    if(process.argv.includes('--live')) {
      remote=true
      await page.goto(origin+'?spawn=Bridge#WiiSportsResort/WuhuIsland')
      await page.waitForFunction(()=>document.querySelector('#map').textContent.includes('Wuhu Island') && document.querySelector('#row').onclick,null,{timeout:60000})
      assert.ok(requests.some(url=>url.endsWith('/StageArc.carc')))
      await page.click('#row')
      await page.waitForFunction(()=>Number(document.querySelector('#distance').textContent)>0)
      await page.goto(origin)
      remote=false
    }
    await page.reload()
    await home()
    assert.equal(await catalog.count(),1)
    await toggle()
    assert.equal(await catalog.count(),0)
    assert.equal(await page.locator('#atlas').count(),0)
  }
  assert.deepEqual(errors,[])
  console.log(outDir,'passed. Checked lineup, thumbnails, launch options, bookmarks and catalog visibility.',requests.length,'external requests.')
} finally {
  await browser?.close()
  await server.close()
}
