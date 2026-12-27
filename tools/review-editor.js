// Offline map editor. Each vertex retains its station along the photographed
// path, so notes still identify the original segment after several edits.
const editor=(()=>{
  const store='stillwater.vectorReview.v1'
  let book={},past=[],future=[],base,graph,notes,active=false,mode='move'
  let anchor,zoom=1,center,selected,drag,at,unmap,scale,handles=[],controls=[],segments=[],warning=''
  try{book=JSON.parse(localStorage.getItem(store)??'{}')}
  catch{warning='Local storage unavailable. Export before leaving.'}
  const xy=p=>[p.x,p.y,p.z]
  const round=x=>+x.toFixed(5)
  const xyz=p=>xy(p).map(round)
  const mix=(a,b,f)=>a+(b-a)*f
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
  function nearest(a,b,p){
    const dx=b[0]-a[0],dy=b[1]-a[1]
    const f=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
    return {f,d:dist(p,[a[0]+f*dx,a[1]+f*dy])}
  }
  // Expose useful bend handles without throwing away intermediate samples.
  function vertices(t){
    const ps=t.points.map(([x,y,z],i)=>({x,y,z,i}))
    const flat=ps.map(p=>[p.x,p.z])
    function split(l,r){
      let n,d=Math.min(1,Math.max(.12,t.length*.003))
      for(let i=l+1;i<r;i++){
        const error=nearest(flat[l],flat[r],flat[i]).d
        if(error>d){d=error;n=i}
      }
      if(n){ps[n].handle=true;split(l,n);split(n,r)}
    }
    split(0,ps.length-1)
    const [from,to]=t.key.split('>')
    ps[0].node=from;ps.at(-1).node=to
    return ps
  }
  function inverse([u,v],y){
    const p=map.projection
    if(p.type==='ground'){
      const [,x,z,k]=map.layers[level.selectedIndex]
      return [x+u/k,y,z+v/k]
    }
    if(p.type==='bsp')return [((v-432)/p.k-p.z)/32,y,-((u-640)/p.k+p.x)/32]
    const k=p.type==='sky'?410*Math.sqrt(3)/(p.h-y):p.k
    return [p.x+(u-410)/k,y,p.z+(v-410)/k]
  }
  function snapshot(){
    const paths=Object.fromEntries(Object.entries(graph).filter(([key,ps])=>ps!==base[key]))
    const original={}
    for(const key of new Set([...Object.keys(paths),...notes.map(n=>n.key)])){
      if(base[key])original[key]=tracks.get(key).points
    }
    return {revision:map.revision,scene:data.scene,paths,notes,original,connections:Object.keys(paths).filter(key=>!base[key])}
  }
  function restore(state){
    graph={...base,...state.paths};notes=state.notes
  }
  function save(){
    book[id]=snapshot()
    try{localStorage.setItem(store+'.map.'+id,JSON.stringify(book[id]))}
    catch{warning='Browser storage failed. Export before leaving.'}
    update();draw()
  }
  function commit(before){
    past.push(before);future=[]
    save()
  }
  function undo(from,to){
    if(!from.length)return
    to.push(snapshot());restore(from.pop());clear();save()
  }
  function clear(){
    selected=drag=anchor=null
    $('instruction').value=''
  }
  function load(){
    base=Object.fromEntries(data.trails.map(t=>[t.key,vertices(t)]))
    const archiveKey=store+'.archive.'+id
    $('copied').textContent=''
    let draft=book[id],previous
    try{
      draft=JSON.parse(localStorage.getItem(store+'.map.'+id))??draft
      previous=JSON.parse(localStorage.getItem(archiveKey))
    }catch{warning='Local storage unavailable. Export before leaving.'}
    // Legacy reviews only recorded samples for edited paths.
    const stale=draft&&(draft.revision?draft.revision!==map.revision:
      Object.entries(draft.original??{}).some(([key,ps])=>
        JSON.stringify(tracks.get(key)?.points)!==JSON.stringify(ps))||
      Object.entries(draft.paths).some(([key,ps])=>!draft.connections?.includes(key)&&
        base[key]?.at(-1).i!==ps.at(-1).i))
    if(stale&&(draft.notes.length||Object.keys(draft.paths).length)){
      previous=draft
      try{
        localStorage.setItem(archiveKey,JSON.stringify(previous))
        warning='Route updated. The previous draft was archived.'
      }catch{warning='Archive storage failed. Download the previous draft before leaving.'}
    }
    $('archive').hidden=!previous
    $('archive').onclick=()=>download(JSON.stringify({format:'stillwater.vectorReview.v1',rides:[{ride:id,title:map.name,...previous}]}))
    restore(stale||!draft?{paths:{},notes:[]}:draft)
    if(draft&&draft.revision!==map.revision){
      book[id]=snapshot()
      try{localStorage.setItem(store+'.map.'+id,JSON.stringify(book[id]))}
      catch{warning='Browser storage failed. Export before leaving.'}
    }
    toggle(false)
  }
  function toggle(value){
    active=value;clear();center=null;zoom=1;mode='move'
    chart.style.cursor=''
    document.body.classList.toggle('editing',active)
    $('editor').hidden=!active
    $('editMode').textContent=active?'Review map':'Edit map'
    set('editMode',active);set('guides',true)
    update();draw()
  }
  function rangeText(s){
    if(!tracks.has(s.key))return label(s.key)+' · new connection'
    const m=tracks.get(s.key).step
    return label(s.key)+' · '+(s.a*m).toFixed(1)+'–'+(s.b*m).toFixed(1)+' m'
  }
  function update(){
    const changed=Object.keys(snapshot().paths)
    $('error').textContent=warning||(changed.length?'Pink paths are drafts. Snapshots, turns and coverage show the original map.':'')
    $('copy').textContent='Copy for AI ('+(notes.length+changed.length)+')'
    if(!active)return
    for(const name of ['move','insert','connect','annotate'])set(name,mode===name)
    $('undo').disabled=!past.length;$('redo').disabled=!future.length
    const span=selectedSpan()
    $('cut').disabled=$('curve').disabled=!span
    $('curve').textContent=span?.left.curve?'Straighten':'Bézier'
    $('revert').title='Reset the whole path, including deleted segments'
    $('revert').textContent=selected&&!base[selected.key]?'Remove link':'Reset bends'
    $('removePoint').disabled=!selected?.point||!!selected.node
    $('revert').disabled=!selected||!changed.includes(selected.key)
    $('save').disabled=$('instruction').disabled=!selected
    $('save').textContent=selected?.noteIndex===undefined?'Add note':'Update note'
    $('selection').textContent=selected?(selected.node?'Junction · '+selected.node:rangeText(selected)):'Edit '+map.name
    $('hint').textContent=mode==='move'?'Drag a square junction or round bend. Double-click a line to insert a point. Drag empty space to pan.':
      mode==='insert'?'Click any line to insert a bend, then drag it. Scroll to zoom.':'Click a section between two handles. Add instructions for that segment.'
    if(mode==='connect')$('hint').textContent=anchor?'From '+anchor.node+' · select the other square junction.':'Choose two square junctions for a new path.'
    else if(span&&mode==='move')$('hint').textContent=span.left.curve?'Drag the two gold controls to shape the curve.':'Bézier adds two controls. Delete segment leaves a gap between these handles.'
    else if(mode==='move')$('hint').textContent='Select a line to curve or delete it. Drag points to move them. Double-click a line to add a point.'
    $('saved').textContent=changed.length+' edited paths · '+notes.length+(notes.length===1?' note':' notes')+' · saved in this browser'
    $('items').replaceChildren()
    for(const key of changed)graph[key].forEach((p,j)=>{
      if(!p.gap)return
      const restore=document.createElement('button')
      restore.textContent='Restore '+rangeText({key,a:p.i,b:graph[key][j+1].i})
      restore.onclick=()=>{
        const before=snapshot(),ps=graph[key].slice()
        ps[j]={...p,gap:false};graph[key]=ps;clear();commit(before)
      }
      $('items').append(restore)
    })
    notes.forEach((n,i)=>{
      const row=document.createElement('div'),go=document.createElement('button'),del=document.createElement('button')
      row.className='row';go.textContent=rangeText(n)+' · '+n.text
      go.onclick=()=>{choose({...n,noteIndex:i});center=project(xy(sample(graph[n.key],(n.a+n.b)/2)));draw()}
      del.textContent='Remove'
      del.onclick=()=>{const before=snapshot();notes=notes.filter((_,j)=>j!==i);clear();commit(before)}
      row.append(go,del);$('items').append(row)
    })
  }
  // Controls are offsets from their respective endpoints. Moving a
  // shared junction translates its tangent on every connected curve.
  const blend=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t)})
  const offset=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z})
  const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y,z:a.z+b.z})
  function splitCurve(a,b,t){
    const [u,v]=a.curve,c=add(a,u),d=add(b,v)
    const e=blend(a,c,t),f=blend(c,d,t),g=blend(d,b,t)
    const l=blend(e,f,t),r=blend(f,g,t),mid=blend(l,r,t)
    return {mid,left:[offset(e,a),offset(l,mid)],right:[offset(r,mid),offset(g,b)]}
  }
  function selectedSpan(){
    if(!selected||selected.point||selected.noteIndex!==undefined)return
    const ps=graph[selected.key],j=ps.findIndex(p=>p.i===selected.a)
    if(j<0||ps[j].gap)return
    return {ps,j,left:ps[j],end:ps.findIndex(p=>p.i===selected.b)}
  }
  function changeSpan(cut){
    const span=selectedSpan()
    if(!span)return
    const before=snapshot(),{j,left,end}=span,ps=span.ps.slice(),right=ps[end]
    const start={...left}
    if(cut)start.gap=true
    else if(left.curve)delete start.curve
    else {
      const a=sample(ps,mix(left.i,right.i,1/3)),b=sample(ps,mix(left.i,right.i,2/3))
      // Fit the existing bend at one and two thirds of its length.
      const c={},d={}
      for(const k of ['x','y','z']){
        c[k]=(18*a[k]-9*b[k]-5*left[k]+2*right[k])/6
        d[k]=(18*b[k]-9*a[k]-5*right[k]+2*left[k])/6
      }
      start.curve=[offset(c,left),offset(d,right)]
    }
    ps.splice(j,end-j,start);graph[selected.key]=ps
    if(cut)clear()
    commit(before)
  }
  function sample(ps,i){
    const j=ps.findIndex(p=>p.i>=i)
    if(j<0)return ps.at(-1)
    if(!j||ps[j].i===i)return ps[j]
    const a=ps[j-1],b=ps[j],f=(i-a.i)/(b.i-a.i)
    return {...(a.curve?splitCurve(a,b,f).mid:blend(a,b,f)),i}
  }
  const portion=(ps,a,b)=>[sample(ps,a),...ps.filter(p=>p.i>a&&p.i<b),sample(ps,b)]
  function choose(s){
    selected=s;$('instruction').value=s.text??''
    const t=tracks.get(s.key),i=s.point?.i??(s.a+s.b)/2
    if(!t){update();draw();return}
    const shot=t.shots.find(p=>p.start<=i&&p.end>=i)??t.shots.at(-1)
    if(shot.i!==index)select(shot.i)
    else if(arrival.value!==s.key)chooseArrival(s.key)
    update();draw()
  }
  function paint(projectPoint,toMap,line,k,turnArrows){
    at=p=>projectPoint(xy(p));unmap=toMap;scale=k
    handles=[];segments=[];controls=[]
    if(active)$('scale').textContent=Math.round(zoom*100)+'%'
    const lines=new Map()
    for(const [key,ps] of Object.entries(graph)){
      const changed=ps!==base[key]
      if(!active&&!changed)continue
      const runs=[[]]
      lines.set(key,runs)
      let left=0
      for(let j=0;j<ps.length;j++){
        const point=ps[j]
        if(!point.node&&!point.handle)continue
        if(active)handles.push({key,point,node:point.node,pos:at(point),j})
        if(j>0){
          const a=ps[left].i,b=point.i
          if(ps[left].gap)runs.push([])
          else for(let n=left;n<j;n++){
            const p=ps[n],q=ps[n+1],steps=p.curve?48:1
            const run=runs.at(-1)
            if(!run.length)run.push(p)
            for(let m=1;m<=steps;m++){
              const next=m===steps?q:{...splitCurve(p,q,m/steps).mid,i:mix(p.i,q.i,m/steps)}
              if(active)segments.push({key,a,b,n,start:at(run.at(-1)),end:at(next),m,steps})
              run.push(next)
            }
          }
        }
        left=j
      }
      for(const run of runs)if(run.length){
        const path=run.map(at)
        line(path,'#071924',6);line(path,changed?'#ff71db':'#66ebff',3)
      }
    }
    function highlight({key,a,b},color,width){
      for(const run of lines.get(key)??[]){
        if(!run.length)continue
        const lo=Math.max(a,run[0].i),hi=Math.min(b,run.at(-1).i)
        if(lo<hi)line(portion(run,lo,hi).map(at),color,width)
      }
    }
    for(const n of notes){
      if(!lines.has(n.key))lines.set(n.key,[graph[n.key]])
      highlight(n,'#ffe06a',5)
    }
    if(!active)return
    if(selected)highlight(selected,'white',4)
    const outgoing=(map.turns[arrival.value]??[]).map(key=>{
      const run=lines.get(key)?.[0]??lines.get(reverse(key)).at(-1).slice().reverse()
      return run.map(at)
    }).filter(p=>p.length>1)
    turnArrows(outgoing)
    const span=selectedSpan()
    if(span?.left.curve){
      span.left.curve.forEach((delta,i)=>{
        const end=span.ps[i?span.end:span.j],pos=at(add(end,delta))
        controls.push({pos,end,i})
        line([at(end),pos],'#152330',4);line([at(end),pos],'#ffd568',2)
        ctx.beginPath();ctx.arc(...pos,6,0,Math.PI*2);ctx.fillStyle='#ffd568';ctx.fill()
        ctx.lineWidth=2;ctx.strokeStyle='#152330';ctx.stroke()
      })
    }
    for(const h of handles){
      const [x,y]=h.pos
      const on=anchor===h.point||selected?.point===h.point||h.node&&h.node===selected?.node
      const r=on?7:h.node?5:3.5
      ctx.beginPath()
      if(h.node)ctx.rect(x-r,y-r,2*r,2*r)
      else ctx.arc(x,y,r,0,Math.PI*2)
      ctx.fillStyle=on?'#ff9be2':h.node?'#ffcb87':'#f1fcff'
      ctx.fill();ctx.strokeStyle='#072030';ctx.lineWidth=1.5;ctx.stroke()
    }
    // Dense bend handles must not obscure the legal exit arrows.
    turnArrows(outgoing,true)
  }
  function hit(p){
    let d=12,best
    for(const s of segments){
      const q=nearest(s.start,s.end,p)
      if(q.d<d){best={...s,f:(s.m-1+q.f)/s.steps};d=q.d}
    }
    return best
  }
  function handleAt(p){
    let d=10,best
    for(const h of handles){
      const gap=dist(p,h.pos)
      if(gap<d){best=h;d=gap}
    }
    return best
  }
  function bounds(ps,j){
    let l=Math.max(0,j-1),r=Math.min(ps.length-1,j+1)
    while(l>0&&!ps[l].handle)l--
    while(r<ps.length-1&&!ps[r].handle)r++
    return [l,r]
  }
  function selectHandle(h){
    const ps=graph[h.key],[l,r]=bounds(ps,h.j)
    choose({...h,a:ps[l].i,b:ps[r].i})
  }
  function insert(s){
    if(!s)return
    const before=snapshot(),ps=graph[s.key].slice()
    const i=mix(ps[s.n].i,ps[s.n+1].i,s.f)
    let j=s.n+1
    if(ps[s.n].curve&&s.f>.001&&s.f<.999){
      const {mid,left,right}=splitCurve(ps[s.n],ps[j],s.f)
      ps[s.n]={...ps[s.n],curve:left}
      ps.splice(j,0,{...mid,i,curve:right})
    }else if(s.f<.001)j--
    else if(s.f<.999)ps.splice(j,0,sample(ps,i))
    if(ps[j].node||ps[j].handle)return
    ps[j]={...ps[j],handle:true};graph[s.key]=ps
    mode='move';selectHandle({key:s.key,point:ps[j],j});commit(before)
  }
  function removePoint(){
    if(!selected?.point||selected.node)return
    const {key,j}=selected,before=snapshot(),ps=graph[key].slice(),[l,r]=bounds(ps,j)
    ps[l]={...ps[l],gap:ps[l].gap||ps[j].gap}
    delete ps[l].curve
    ps.splice(l+1,r-l-1);graph[key]=ps;clear();commit(before)
  }
  function move(h,p){
    const [x,,z]=inverse(unmap(p),h.point.y)
    const dx=x-h.point.x,dz=z-h.point.z
    // A node is shared by name. Coincident tracks on different floors
    // remain independent. Fall off to zero at each neighbouring handle.
    for(const [key,original] of Object.entries(drag.original)){
      if(!h.node&&key!==h.key)continue
      const j=h.node?original.findIndex(v=>v.node===h.node):h.j
      if(j<0)continue
      const [l,r]=bounds(original,j)
      const ps=original.slice()
      for(let n=l;n<=r;n++){
        const q=ps[n],end=n<j?l:r
        const weight=n===j?1:(q.i-ps[end].i)/(original[j].i-ps[end].i)
        ps[n]={...q,x:q.x+dx*weight,z:q.z+dz*weight}
      }
      graph[key]=ps
    }
    selected.point=graph[h.key][h.j]
  }
  function resetPath(){
    if(!selected)return
    const before=snapshot(),key=selected.key
    if(!base[key]){
      delete graph[key];notes=notes.filter(n=>n.key!==key)
      clear();commit(before);return
    }
    const ps=base[key],current=graph[key]
    // Preserve junction moves on neighbouring paths during a bend reset.
    graph[key]=ps.map((p,i)=>{
      const f=p.i/ps.at(-1).i
      return {...p,x:p.x+mix(current[0].x-ps[0].x,current.at(-1).x-ps.at(-1).x,f),
        z:p.z+mix(current[0].z-ps[0].z,current.at(-1).z-ps.at(-1).z,f)}
    })
    if([0,-1].every(i=>ps.at(i).x===current.at(i).x&&ps.at(i).z===current.at(i).z))graph[key]=ps
    clear();commit(before)
  }
  function connect(h){
    if(!h?.node)return
    if(!anchor){anchor=h.point;update();draw();return}
    const key=anchor.node+'>'+h.node
    if(h.node===anchor.node||graph[key]||graph[reverse(key)]){
      $('hint').textContent='Choose a different, unconnected junction.'
      return
    }
    const before=snapshot()
    graph[key]=[anchor,h.point].map(({x,y,z,node},i)=>({x,y,z,node,i}))
    clear();mode='move';choose({key,a:0,b:1});commit(before)
  }
  const pointer=e=>{const b=chart.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
  const middle=()=>[chart.clientWidth/2,chart.clientHeight/2]
  function magnify(f,p=middle()){
    if(!active||drag)return
    const next=Math.min(64,Math.max(1,zoom*f)),target=unmap(p),c=unmap(middle())
    center=target.map((x,i)=>x+(c[i]-x)*zoom/next);zoom=next;draw()
  }
  chart.onwheel=e=>{if(active){e.preventDefault();magnify(Math.exp(-e.deltaY*.002),pointer(e))}}
  chart.onpointerdown=e=>{
    if(!active||drag)return
    const p=pointer(e),s=hit(p),h=handleAt(p)
    if(e.button===0){
      if(mode==='connect'&&h?.node){connect(h);return}
      if(mode==='insert'&&s){insert(s);return}
      const control=controls.find(c=>dist(c.pos,p)<10)
      if(mode==='move'&&control){
        drag={control,start:p,before:snapshot()}
      }else if(mode==='move'&&h){
        const keys=h.node?Object.keys(map.turns).filter(k=>k.endsWith('>'+h.node)):[]
        const old=arrival.value
        selectHandle(h)
        if(keys.length)chooseArrival(keys[(keys.indexOf(old)+1)%keys.length])
        drag={h,start:p,original:{...graph},before:snapshot()}
      }else if(s){
        choose({key:s.key,a:s.a,b:s.b})
        if(mode==='annotate')$('instruction').focus({preventScroll:true})
        return
      }
    }
    drag??={start:p,center:unmap(middle())}
    drag.pointer=e.pointerId;chart.setPointerCapture(e.pointerId)
  }
  chart.onpointermove=e=>{
    if(!active)return
    const p=pointer(e)
    if(!drag){chart.style.cursor=handleAt(p)?'move':hit(p)?'crosshair':'grab';return}
    if(e.pointerId!==drag.pointer)return
    if(!drag.moved&&dist(drag.start,p)<2)return
    drag.moved=true
    if(drag.control){
      const {end,i}=drag.control,{ps,j,left}=selectedSpan()
      const [x,y,z]=inverse(unmap(p),end.y+left.curve[i].y)
      const curve=left.curve.slice()
      curve[i]=offset({x,y,z},end)
      graph[selected.key]=ps.slice();graph[selected.key][j]={...left,curve}
    }else if(drag.h)move(drag.h,p)
    else center=drag.center.map((c,i)=>c+(drag.start[i]-p[i])/scale)
    draw()
  }
  chart.onpointerup=e=>{
    if(!drag||drag.pointer!==e.pointerId)return
    const done=drag;drag=null
    if((done.h||done.control)&&done.moved)commit(done.before)
  }
  chart.onpointercancel=()=>{if(drag?.before)restore(drag.before);clear();update();draw()}
  chart.ondblclick=e=>{if(active&&mode==='move'&&!handleAt(pointer(e)))insert(hit(pointer(e)))}
  $('editMode').onclick=()=>{if(data)toggle(!active)}
  $('in').onclick=()=>magnify(1.6);$('out').onclick=()=>magnify(1/1.6)
  $('fit').onclick=()=>{center=null;zoom=1;draw()}
  $('cut').onclick=()=>changeSpan(true)
  $('curve').onclick=()=>changeSpan(false)
  $('removePoint').onclick=removePoint;$('revert').onclick=resetPath
  for(const name of ['move','insert','connect','annotate'])$(name).onclick=()=>{mode=name;anchor=null;update();draw()}
  $('undo').onclick=()=>undo(past,future);$('redo').onclick=()=>undo(future,past)
  $('cancel').onclick=()=>{clear();update();draw()}
  $('save').onclick=()=>{
    const text=$('instruction').value.trim()
    if(!text){$('hint').textContent='Enter instructions first.';return}
    const before=snapshot(),{key,a,b,noteIndex}=selected
    notes=notes.slice();const track=tracks.get(key)
    const context=track?{
      fromM:round(track.step*a),toM:round(track.step*b),
      originalSection:portion(base[key],a,b).map(xyz),
      snapshot:shots[index].t===track?'shoulder/'+id+'/'+index+'.jpg':undefined
    }:{}
    notes[noteIndex??notes.length]={key,a,b,text,...context,layer:map.layers[level.selectedIndex][0]}
    clear();commit(before)
  }
  window.addEventListener('keydown',e=>{
    if(!active||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
    if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();if(selected?.point)removePoint();else changeSpan(true)}
    if(e.key==='Escape')chart.onpointercancel()
  })
  function review(compact){
    if(!data)return
    const ride=id,draft=snapshot()
    const rides=[]
    if(draft.notes.length||Object.keys(draft.paths).length){
      const source=maps[ride].group==='Hyrule'?'plans/hyrule/'+ride+'.json':
        maps[ride].group==='Original rides'?'src/game/'+({Sunspire:'sunspire',Aurora:'aurora',CoralBay:'coral'}[ride]??'regions')+'.ts':'routes/authored/'+ride+'.json'
      const entry={ride,title:maps[ride].name,source,...draft}
      if(compact){
        // Keep source sample indices, actual moved handles and curve controls.
        // Untouched samples are available in the gallery alongside the ride.
        delete entry.original
        entry.notes=draft.notes.map(({originalSection,...n})=>n)
        entry.paths={}
        for(const [key,ps] of Object.entries(draft.paths)){
          entry.paths[key]=ps.filter(p=>p.node||p.handle).map(p=>{
            const v={i:round(p.i),xyz:xyz(p)}
            if(p.gap)v.deleteToNext=true
            if(p.curve&&!p.gap)v.cubicOffsets=p.curve.map(xyz)
            return v
          })
        }
      }
      rides.push(entry)
    }
    if(!rides.length){$('error').textContent='Move a point or save a note before exporting.';return}
    return JSON.stringify({
      format:compact?'stillwater.vectorReview.compact.v2':'stillwater.vectorReview.v2',
      instructions:'Apply route edits in metres [x,y,z], y is height. Use original sample indices i and note ranges a,b from scout/route-review/shoulder/<ride>/frames.js. Keep untouched bends. A gap or deleteToNext removes the span to the next handle. Leave it disconnected. curve or cubicOffsets holds two cubic Bézier control offsets from the start and end respectively. Refit heights, review legal turns and reverse travel, then verify with new photos.',
      rides
    },null,compact?0:2)
  }
  $('copy').onclick=async()=>{
    const text=review(true)
    if(!text)return
    try{
      await navigator.clipboard.writeText(text)
      $('copied').textContent='Copied'
      setTimeout(()=>{$('copied').textContent=''},2500)
    }catch{
      $('payload').value=text;$('clipboard').showModal()
      $('payload').focus();$('payload').select()
    }
  }
  $('export').onclick=()=>download(review(false))
  function download(text){
    if(!text)return
    const a=document.createElement('a')
    a.download='stillwater-route-review.json'
    a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}))
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  return {get active(){return active},get center(){return center},get zoom(){return zoom},
    reset(){clear();past=[];future=[];active=false;warning='';chart.style.cursor=''},load,update,paint}
})()
