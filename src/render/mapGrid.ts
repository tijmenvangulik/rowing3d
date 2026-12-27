import type { GameChoice, RouteChoice } from '../maps'
import { routeCard,mapCount,setCover } from './routeCard'

export const gridWidth=1620,gridHeight=1080
const columns=3,pageSize=9
type GridView={stage:'sets'} | {
  stage:'scene'|'spawn'|'direction'
  sceneIndex:number
  spawn:string
  direction:string
  choice:string
  status:string
}
type Tile={card:ReturnType<typeof routeCard>,image?:HTMLImageElement}

export class MapGrid {
  private tiles=new Map<string,Tile>()
  revision=0

  private tile(scene:RouteChoice) {
    let tile=this.tiles.get(scene.id)
    if(!tile) {
      const card=routeCard(scene.course)
      tile={card}
      if(card.photo) {
        const image=tile.image=new Image()
        image.onload=()=>this.revision++
        image.src=card.photo
      }
      this.tiles.set(scene.id,tile)
    }
    return tile
  }

  draw(c:CanvasRenderingContext2D,games:GameChoice[],setIndex:number,view:GridView,revision?:string) {
    const sets=view.stage==='sets',game=games[setIndex]
    const scenes=sets?games.map(setCover):game.scenes
    const selected=sets?setIndex:view.sceneIndex
    const page=Math.floor(selected/pageSize)*pageSize
    const scene=scenes[selected],current=this.tile(scene)
    const cream='#fff8ea',muted='#c7dbdf',gold='#ffc693',dark='#071926'
    function box(x:number,y:number,w:number,h:number,colour:string,stroke?:string) {
      c.beginPath()
      c.roundRect(x,y,w,h,16)
      c.fillStyle=colour
      c.fill()
      if(stroke) {
        c.lineWidth=6
        c.strokeStyle=stroke
        c.stroke()
      }
    }
    function text(value:string,x:number,y:number,size:number,max:number,colour=cream,serif=false) {
      c.font='bold '+size+'px '+(serif?'Georgia,serif':'sans-serif')
      c.fillStyle=colour
      c.fillText(value,x,y,max)
    }
    c.textAlign='left'
    c.fillStyle='#0c1e2b'
    c.fillRect(0,0,gridWidth,gridHeight)
    text(sets?'Choose a set':game.name,40,78,60,750,cream,true)
    text((selected+1)+' / '+scenes.length,826,73,35,160,muted)
    if(revision) text(revision,1450,68,26,134,muted)
    for(const [i,item] of scenes.slice(page,page+pageSize).entries()) {
      const {card,image}=this.tile(item)
      const x=40+i%columns*340,y=119+Math.floor(i/columns)*285
      const active=item===scene
      box(x,y,318,262,active?'#1b4051':'#142e3d',active?card.colour:undefined)
      c.save()
      c.clip()
      if(image?.naturalWidth) c.drawImage(image,x,y,318,164)
      else card.draw(c,x,y,318,164)
      c.restore()
      text(sets?games[page+i].name:item.name,x+14,y+203,32,!sets && card.photo?216:290,cream,true)
      text(sets?mapCount(games[page+i]):card.distance,x+14,y+243,29,210,card.colour)
      if(!sets && card.photo) card.draw(c,x+236,y+178,74,70)
    }
    const x=1080,w=500
    if(sets) {
      text(game.name,x,158,46,w,cream,true)
      text(mapCount(game),x,214,34,w,current.card.colour)
      for(const [i,route] of game.scenes.slice(0,10).entries()) {
        text(route.name,x,290+62*i,32,w,muted)
        c.fillStyle='#294858'
        c.fillRect(x,309+62*i,w,2)
      }
      if(game.scenes.length>10) text('+'+(game.scenes.length-10)+' more',x,920,30,w,muted)
      text('Stick to browse    ·    ↑ from top for menu',40,1030,32,760)
      text('Grip to resume',824,1030,30,240,muted)
      box(x,980,w,74,gold)
      c.textAlign='center'
      text('Trigger to browse maps',x+w/2,1030,34,w-32,dark)
      return
    }
    const {stage,spawn,direction,choice,status}=view
    text(scene.name,x,158,46,w,cream,true)
    const description=scene.course.flavour??Object.values(scene.course.portals??{}).join('  ·  ')
    c.font='27px sans-serif'
    c.fillStyle=muted
    let line='',y=205
    for(const word of description.split(' ')) {
      if(line && c.measureText(line+' '+word).width>w) {
        c.fillText(line,x,y)
        line=''
        y+=33
      }
      line+=(line?' ':'')+word
    }
    c.fillText(line,x,y,w)
    const top=Math.max(268,y+22)
    box(x,top,w,700-top,dark)
    current.card.draw(c,x,top,w,700-top,choice)
    function field(label:string,value:string,y:number,active:boolean) {
      text(label,x,y,28,w,muted)
      box(x,y+14,w,66,'#173447',active?gold:undefined)
      text(active?'‹   '+value+'   ›':value,x+16,y+59,34,w-32,active?gold:cream)
    }
    field('Spawn location',spawn,747,stage==='spawn')
    if(direction) field('Head towards',direction,871,stage==='direction')
    const action=stage==='direction'||(stage==='spawn'&&!direction)?'Trigger to start':'Trigger to select'
    text(stage==='scene'?'Stick to browse    ·    ↑ from top for '+(games.length>1?'sets':'menu'):'← → Change    ·    ↑ Back',40,1030,32,780)
    text('Grip to resume',824,1030,30,240,muted)
    box(x,980,w,74,gold)
    c.textAlign='center'
    text(status||action,x+w/2,1030,34,w-32,dark)
  }
}
