// With Vite running, check the shipped paths against the same room meshes as playback.
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'

const browser=await chromium.launch({
  executablePath:process.env.CHROME??execFileSync('which',['chromium'],{encoding:'utf8'}).trim(),
  args:['--enable-unsafe-swiftshader']
})
try {
  const page=await browser.newPage({ignoreHTTPSErrors:true,viewport:{width:400,height:240}})
  await page.routeWebSocket('**/*',()=>{})
  page.on('console',msg=>{if(msg.type()==='log') console.log(msg.text())})
  await page.addInitScript(()=>sessionStorage.setItem('rowing.testMaps','1'))
  await page.goto(process.env.BASE??'https://localhost:8443/')
  await page.waitForFunction(()=>window.main)
  await page.evaluate(async()=>{
    const {circuit,ports}=await import('/src/game/hyrule.ts')
    const {slots,entrances}=await import('/src/game/passages.ts')
    const {lakeTerrain,ocarinaDrive}=await import('/src/game/sceneSurvey.ts')
    const {courseFor}=await import('/src/maps.ts')
    const {Voyage}=await import('/src/game/course.ts')
    const {parseScene,parseRooms}=await import('/src/noclip/OcarinaOfTime3D/zsi.ts')
    const {DataFetcher}=await import('/src/noclip/DataFetcher.ts')
    const fetcher=new DataFetcher()
    fetcher.getDataURLForPath=path=>'https://z.noclip.website/'+path
    const load=file=>fetcher.fetchData('ZeldaOcarinaOfTime3D/scene/'+file)
    const storage={getItem:()=>null,setItem:()=>{}}
    const world=([x,y,z])=>[-64*z,-64*x,64*y]
    for(const id in ports) {
      const plan=await (await fetch('/plans/hyrule/'+id+'.json')).json()
      const c=circuit(id,plan,courseFor('oot3d/'+id))
      const info=await load(id+'_info.zsi')
      const spawns=entrances(info.createDataView())
      const roomRenderers=await Promise.all(parseScene(info).rooms.map(async file=>
        parseRooms(await load(file.split('/').pop())).find(room=>room.mesh)))
      const terrain=lakeTerrain({roomRenderers})
      if(id==='spot00') {
        const drive=ocarinaDrive({roomRenderers},id,terrain)
        const pose=new Voyage(c,storage,'market_day').matrix()
        for(let z=640;z<=1200;z+=5) {
          const y=drive(pose,0,z)
          if(y===undefined || Math.abs(y-74)>5) throw Error('Market deck missing at '+z)
          pose[13]=y
          pose[14]=z
        }
      }
      const v=new Voyage(c,storage)
      // Start with a neutral lean. A normal ride must stay local even
      // when the portal is the left option at a junction.
      const seen=new Set()
      while(!seen.has(v.from+'>'+v.to)) {
        seen.add(v.from+'>'+v.to)
        if(c.portals[v.to]) throw Error(id+' takes an exit without a lean')
        v.advance(v.remaining+.01,0,.01)
      }
      let length=0
      for(const [key,track] of v.tracks) {
        v.place(key,0)
        if(c.paths[key]) {
          length+=track.length
          for(let i=1;i<track.points.length;i++)
            if(!terrain.line(world(track.points[i-1]),world(track.points[i])))
              throw Error(id+' intersects room at '+key+' sample '+i)
        }
        for(const [index,next] of v.exits.entries()) {
          const ride=new Voyage(c,storage)
          ride.place(key,0)
          ride.progress=Math.max(0,track.length-1)
          for(let j=0;j<4;j++) ride.advance(.01,index===0 ? -.15 : index===v.exits.length-1 ? .15 : 0,.1)
          ride.advance(ride.remaining+.01,0,.01)
          if(ride.to!==next || !ride.matrix().every(Number.isFinite))
            throw Error(id+' missed turn '+key+'>'+next)
        }
      }
      for(const dest in c.portals) {
        const ride=new Voyage(c,storage,dest)
        // Keep the drawbridge crossing and use the actual lake openings at
        // the crest and underwater door, beyond the original spawn points.
        const landings={
          'spot00>market_day':[0,1.16,10],
          'spot00>spot03':[93.5,.85,58.1], // clear the sign beside the river mouth
          'spot00>spot06':[-75,-9.78,211.1],
          'spot03>spot10':[62,11.15,-18.6],
          'spot10>spot03':[31.5,1,-13.3],
          'spot06>spot09':[-63.33,-11.92,38.45],
          'spot06>spot07':[-14.31,-23.59,56.65],
          'spot07>spot06':[-3.18,1,-4.4],
        }
        const target=landings[id+'>'+dest]??spawns[slots[id][dest]]
        const gap=Math.hypot(...ride.track.points[0].map((x,i)=>x-target[i]))
        if(gap>.05) throw Error(id+' misplaced ring for '+dest)
        const fork=ride.to
        ride.advance(ride.track.length+.01,0,.01)
        if(ride.to!==c.through[fork]) throw Error(id+' bad arrival from '+dest)
      }
      console.log(ports[id][0],Math.round(length)+' m',Object.keys(c.portals).length+' exits')
    }
  })
} finally {await browser.close()}
