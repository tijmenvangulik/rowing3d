// Render a share card from an existing view of the original Aurora Sound ride.
// Run with Chromium on PATH. This script makes no network requests and plays no audio.
import {readFileSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {chromium} from 'playwright-core'
const image=readFileSync('docs/vistas/vista-haven.jpg').toString('base64')
const browser=await chromium.launch({
  executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
  headless:true,args:['--no-sandbox'],
})
try {
  const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1})
  await page.route('**/*',route=>route.abort())
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8">
<title>Stillwater share image</title>
<style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:#102437;color:#fff7e6}
.scene{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 46%}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,transparent 48%,#07192544 65%,#071925ee 100%)}
.caption{position:absolute;left:52px;bottom:42px}
h1{display:flex;align-items:center;gap:20px;margin:0 0 8px;font:italic bold 96px/1.1 Georgia,'Times New Roman',serif;letter-spacing:-3px;text-shadow:0 2px 18px #07192566}
h1 svg{width:64px;height:44px;flex:none;margin-top:12px}
p{font:26px/1.4 system-ui,sans-serif;margin:0;color:#fff7e6;letter-spacing:.2px}
</style>
<img class="scene" alt="Aurora above fishing cabins and the railway arch at Haven." src="data:image/jpeg;base64,${image}">
<div class="shade"></div>
<div class="caption"><h1><svg viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M0 7 Q5 2 10 7 T20 7 T30 7 T40 7 M0 16 Q5 11 10 16 T20 16 T30 16 T40 16"/></svg>Stillwater</h1><p>Row somewhere new. Desktop &amp; VR.</p></div></html>`)
  await page.waitForFunction(()=>document.querySelector('img').complete&&document.querySelector('img').naturalWidth>0)
  await page.evaluate(()=>document.fonts.ready)
  mkdirSync('public/share',{recursive:true})
  await page.screenshot({path:'public/share/stillwater-aurora.jpg',type:'jpeg',quality:93})
  console.log('Created public/share/stillwater-aurora.jpg (1200 × 630 pixels)')
} finally {await browser.close()}
