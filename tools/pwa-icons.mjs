// Rasterize Stillwater's existing icon for PWA and Android launcher use.
import {readFileSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {chromium} from 'playwright-core'
const svg=readFileSync('public/icon.svg').toString('base64')
const browser=await chromium.launch({executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),args:['--no-sandbox']})
try {
  mkdirSync('public/icons',{recursive:true})
  for(const size of [192,512]) {
    const page=await browser.newPage({viewport:{width:size,height:size},deviceScaleFactor:1})
    await page.route('**/*',route=>route.abort())
    await page.setContent(`<html><meta charset="utf-8"><style>body{margin:0}img{display:block;width:100vw;height:100vh}</style><img alt="Stillwater" src="data:image/svg+xml;base64,${svg}"></html>`)
    await page.waitForFunction(()=>document.querySelector('img').complete&&document.querySelector('img').naturalWidth>0)
    await page.screenshot({path:`public/icons/icon-${size}.png`})
    await page.close()
  }
  console.log('Created the 192px and 512px PWA icons from public/icon.svg')
} finally {await browser.close()}
