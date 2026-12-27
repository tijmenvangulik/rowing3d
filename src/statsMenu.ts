import { profiles } from './saves'
import { summary, type RideLog } from './game/stats'

function distance(m:number) {
  return m<1000?Math.round(m)+' m':(m/1000).toFixed(2)+' km'
}

function duration(seconds:number) {
  const s=Math.round(seconds)
  return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')
}

export function statsMenu(current:()=>RideLog,title:(id:string)=>string) {
  const get=(id:string)=>document.getElementById(id)!
  const dialog=get('stats') as HTMLDialogElement
  const map=get('stats-map') as HTMLSelectElement
  const period=get('stats-period') as HTMLSelectElement
  const download=get('stats-export') as HTMLButtonElement
  get('open-stats').onclick=()=>{
    const log=current()
    const rides=log.history(profiles)
    const ids=[...new Set(rides.flatMap(ride=>Object.keys(ride.maps)))]
    ids.sort((a,b)=>title(a).localeCompare(title(b)))
    map.replaceChildren(new Option('All maps',''),...ids.map(id=>new Option(title(id),id)))
    get('stats-rider').textContent=profiles.active.name
    get('stats-warning').textContent=log.failed?'Could not save this ride. Download your history before leaving.':''
    download.disabled=!rides.length
    download.onclick=()=>{
      const data=JSON.stringify({rider:profiles.active.name,rides},null,2)
      const link=document.createElement('a')
      link.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
      link.download='stillwater-rides.json'
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),1000)
    }
    function render() {
      const days=Number(period.value)
      const date=new Date()
      date.setHours(0,0,0,0)
      const since=days?date.setDate(date.getDate()-days+1):0
      const {total,longest,rows}=summary(rides,map.value,since)
      const metrics=[
        ['Distance',distance(total.metres)],['Moving time',duration(total.seconds)],
        ['Strokes',total.strokes.toLocaleString()],['Rides',rows.length.toLocaleString()],
        ['Longest ride',distance(longest)],
      ]
      get('stats-summary').replaceChildren(...metrics.map(([label,value])=>{
        const item=document.createElement('div')
        const term=document.createElement('dt'),detail=document.createElement('dd')
        term.textContent=label
        detail.textContent=value
        item.append(term,detail)
        return item
      }))
      get('stats-empty').hidden=!!rows.length
      get('stats-rows').replaceChildren(...rows.map(row=>{
        const tr=document.createElement('tr')
        const label=tr.insertCell()
        label.textContent=row.maps.map(title).join(' · ')
        const time=document.createElement('small')
        time.textContent=new Date(row.started).toLocaleString()
        label.append(time)
        tr.insertCell().textContent=distance(row.metres)
        tr.insertCell().textContent=duration(row.seconds)
        tr.insertCell().textContent=row.strokes.toLocaleString()
        return tr
      }))
    }
    map.onchange=period.onchange=render
    render()
    dialog.showModal()
  }
}
