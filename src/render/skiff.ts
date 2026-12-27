// Seat coordinates in metres. Each station describes a half-section of the hull.
type Point=[number,number,number]
const ink=0x102333, teal=0x205062, trim=0xffeed0, orange=0xf66931

export function skiff() {
  const vertices:number[]=[]
  function quad(a:Point,b:Point,c:Point,d:Point,color:number) {
    const vertex=(p:Point,u:number,v:number)=>vertices.push(...p,
      (color>>16)/255,((color>>8)&255)/255,(color&255)/255,u,v)
    vertex(a,0,0); vertex(b,1,0); vertex(c,1,1)
    vertex(c,1,1); vertex(d,0,1); vertex(a,0,0)
  }
  const stations=[
    // forward, beam radius, rail height, cockpit opening
    [-1.10,.09,-.52,0],[-.65,.39,-.52,0],[-.46,.45,-.51,.31],
    [0,.48,-.50,.37],[.54,.46,-.49,.35],[1.01,.41,-.47,.288],
    [1.16,.37,-.46,0],[1.43,.27,-.45,0],[1.93,.10,-.42,0],[2.14,.012,-.40,0],
  ]
  for(const side of [-1,1]) {
    let prev:Point[]|undefined
    for(const [z,w,h,opening] of stations) {
      const p=(x:number,y:number):Point=>[side*x,h+y,-z]
      const lip=Math.min(w*.22,.034)
      const rim=Math.min(w-lip*2,opening+.035)
      const section=[
        p(0,-.45),p(w*.79,-.36),p(w,-.065),p(w,-.022),p(w-lip,0),
        p(w-lip*1.36,0),p(rim,.006),p(opening,.006),p(opening,-.045),
        p(opening*.84,-.34),p(0,-.34),
      ]
      const colors=[ink,0xa53823,trim,orange,0xffb355,orange,trim,ink,teal,ink]
      if(prev) for(let i=0;i<colors.length;i++)
        quad(prev[i],prev[i+1],section[i+1],section[i],colors[i])
      prev=section
    }
    // Twin bow stripes and rubber grip pads along the gunwales.
    for(let i=6;i<stations.length-1;i++) {
      const stripe=(j:number,k:number):Point=>{
        const [z,w,h]=stations[j]
        return [side*w*k,h+.012,-z]
      }
      quad(stripe(i,.22),stripe(i,.38),stripe(i+1,.38),stripe(i+1,.22),ink)
    }
    for(let i=0;i<9;i++) {
      const grip=(k:number,x:number):Point=>{
        const z=.12+.041*k
        return [side*(x-.037*z),-.49+.0185*z,-z]
      }
      quad(grip(i,.396),grip(i,.426),grip(i+.75,.426),grip(i+.75,.396),ink)
    }
  }

  // Crossbeam under the display and paired foot braces.
  function beam(w:number,y:number,z:number,h:number,d:number) {
    const a:Point=[-w,y,z], b:Point=[w,y,z]
    quad(a,b,[w,y,z-d],[-w,y,z-d],0x387084)
    quad(a,b,[w,y-h,z],[-w,y-h,z],ink)
    quad([-w,y-.012,z+.001],[w,y-.012,z+.001],[w,y-.022,z+.001],[-w,y-.022,z+.001],0x538b92)
  }
  beam(.31,-.45,-.91,.078,.1)
  beam(.31,-.732,-.61,.11,.068)
  beam(.29,-.707,-.78,.13,.068)

  // Raked instrument housing. The display's local Y points up and away.
  const panel=(x:number,y:number,d:number):Point=>[x,-.336+.88*y+.475*d,-.95-.475*y+.88*d]
  const outline=(w:number,h:number,d:number,r=.026)=>[
    [-w+r,h],[w-r,h],[w,h-r],[w,-h+r],[w-r,-h],[-w+r,-h],[-w,-h+r],[-w,h-r],
  ].map(([x,y])=>panel(x,y,d))
  function band(a:Point[],b:Point[],color:number) {
    for(let i=0;i<a.length;i++) {
      const j=(i+1)%a.length
      quad(a[i],a[j],b[j],b[i],color)
    }
  }
  const back=outline(.405,.162,-.082),edge=outline(.405,.162,0)
  const bezel=outline(.394,.151,.012),glass=outline(.378,.135,.013,0)
  band(back,edge,teal)
  band(edge,bezel,0x387084)
  band(bezel,glass,ink)
  // Negative red selects the dashboard texture.
  quad(glass[0],glass[1],glass[4],glass[5],-1)
  // Grip-space handles. UV.x above 1 selects a tracked transform.
  for(const hand of [2,3]) {
    const accent=hand===2?0x70e7ce:0xffbd68
    const rings=[[0,-.078],[.016,-.07],[.021,.022],[.031,.039],[.031,.05],[0,.05]]
    const colors=[teal,ink,trim,accent,teal]
    for(let i=0;i<12;i++) {
      const point=(j:number,k:number):Point=>{
        const [r,y]=rings[j],angle=k*Math.PI/6
        return [r*Math.cos(angle),y,r*Math.sin(angle)-y*.32]
      }
      for(let j=0;j<colors.length;j++) {
        const start=vertices.length
        quad(point(j,i),point(j+1,i),point(j+1,i+1),point(j,i+1),colors[j])
        for(let v=start+6;v<vertices.length;v+=8) vertices[v]=hand
      }
    }
  }
  // The last six vertices form the seat-relative map picker. It replaces
  // the hull during browsing so the grips cannot cover any controls.
  quad([-1.11,.61,-1.46],[1.11,.61,-1.46],[1.11,-.87,-1.46],[-1.11,-.87,-1.46],-1)
  return new Float32Array(vertices)
}
