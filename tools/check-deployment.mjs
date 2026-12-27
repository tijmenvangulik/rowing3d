// Public GitHub API checks need no additional credentials.
import assert from 'node:assert/strict'
const sha=process.argv[2]
assert.match(sha??'',/^[a-f0-9]{40}$/,'Pass the full pushed commit SHA')
const api='https://api.github.com/repos/traverseda/rowing/actions/workflows/pages.yml/runs?head_sha='+sha+'&per_page=1'
let success=false
for(let attempt=0;attempt<30;attempt++) {
  const response=await fetch(api,{headers:{Accept:'application/vnd.github+json','User-Agent':'stillwater-deployment-check'}})
  assert.ok(response.ok,'Cannot read deployment status: HTTP '+response.status)
  const run=(await response.json()).workflow_runs?.[0]
  console.log(run?`${run.html_url}: ${run.status} (${run.conclusion??'pending'})`:'Waiting for Actions to start')
  if(run?.status==='completed') {
    assert.equal(run.conclusion,'success','GitHub Pages workflow failed')
    success=true
    break
  }
  await new Promise(resolve=>setTimeout(resolve,20000))
}
assert.ok(success,'Deployment did not finish within 10 minutes; check GitHub Actions')
for(const [path,text] of [['','Stillwater'],['blog/','Four ways home in the rain'],['docs/devlog/monsoon/','Four ways home in the rain'],['docs/maps.html','Eight routes']]) {
  const url='https://traverseda.github.io/rowing/'+path+'?revision='+sha
  const response=await fetch(url)
  assert.equal(response.status,200,'Public page failed: '+url)
  const html=await response.text()
  assert.ok(html.includes(text),'Unexpected page: '+url)
  if(path==='')assert.ok(html.includes('property="og:image" content="https://traverseda.github.io/rowing/share/stillwater-aurora.jpg"'),'Missing static share image metadata')
  console.log('Public page responds: '+url)
}
const image=await fetch('https://traverseda.github.io/rowing/share/stillwater-aurora.jpg?revision='+sha)
assert.equal(image.status,200,'Share image is unavailable')
assert.match(image.headers.get('content-type')??'',/^image\/jpeg/,'Share image has the wrong content type')
assert.equal(new DataView(await image.arrayBuffer()).getUint16(0),0xffd8,'Share image is not a JPEG')
console.log('Public share image responds as image/jpeg')
