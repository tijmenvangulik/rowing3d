import { DeviceProgram } from '../noclip/Program'
import { GfxShaderLibrary } from '../noclip/gfx/helpers/GfxShaderLibrary'
import { islandScale, shadowSize, span, sunX, sunZ } from './solar'
import { shoreDistances, waveLevels, waveSize, type WaterBounds } from './waves'
import type { GfxRenderHelper } from '../noclip/gfx/render/GfxRenderHelper'
import { GfxMipFilterMode, GfxTexFilterMode, GfxWrapMode, makeTextureDescriptor2D, GfxFormat } from '../noclip/gfx/platform/GfxPlatform'

export function waterTexture(helper:GfxRenderHelper,size:number,levels:Uint8Array[],repeat=false){
  const format=repeat?GfxFormat.U8_RGBA_NORM:GfxFormat.U8_R_NORM
  const gfxTexture=helper.device.createTexture(makeTextureDescriptor2D(format,size,size,levels.length))
  helper.device.uploadTextureData(gfxTexture,0,levels)
  const wrap=repeat?GfxWrapMode.Repeat:GfxWrapMode.Clamp
  const gfxSampler=helper.renderCache.createSampler({
    minFilter:GfxTexFilterMode.Bilinear,magFilter:GfxTexFilterMode.Bilinear,
    mipFilter:repeat?GfxMipFilterMode.Linear:GfxMipFilterMode.Nearest,wrapS:wrap,wrapT:wrap,
  })
  return {gfxTexture,gfxSampler}
}
export function waterTextures(helper:GfxRenderHelper,verts:Float32Array,bounds:WaterBounds){
  return [waterTexture(helper,waveSize,waveLevels(),true),
    waterTexture(helper,bounds.size,[shoreDistances(verts,bounds)])]
}

export type WaterStyle={
  bounds:WaterBounds
  sky:number,horizon:number,deep:number,shelf:number,foam:number,sun:number
  direction:[number,number,number]
  night?:boolean
  strata?:boolean
  planet?:boolean
  rain?:boolean
  chop:number
}
export const lagoon:WaterStyle={
  bounds:{x:0,z:0,size:1024,span:800},
  sky:0x2085ee,horizon:0xd1f4ff,deep:0x006a9f,shelf:0x38e2c1,foam:0xeafff8,sun:0xffedb3,
  direction:[-sunX,1,-sunZ],chop:1,
}
export const sunset:WaterStyle={
  ...lagoon,sky:0x6339ab,horizon:0xffab80,deep:0x20285d,shelf:0x218c99,
  sun:0xffde84,direction:[-.26,.17,-1],chop:.8,
}
export const polar:WaterStyle={
  ...lagoon,sky:0x101533,horizon:0x678db6,deep:0x061637,shelf:0x17607b,foam:0xb9e9ff,
  sun:0xe2f7ff,direction:[-.12,.25,-1],chop:.62,
}
export function rgb(c:number) {return 'vec3('+[c>>16,c>>8&255,c&255].map(v=>(v/255).toFixed(4)).join(',')+')'}

export const sceneUniforms=GfxShaderLibrary.MatrixLibrary+`
layout(std140) uniform ub_Lake {
#ifdef LAKE_STEREO
 Mat4x4 u_Matrices[2];
 vec4 u_Eyes[2];
#define u_Matrix u_Matrices[gl_ViewID_OVR]
#define u_EyeTime u_Eyes[gl_ViewID_OVR]
#else
 Mat4x4 u_Matrix;
 vec4 u_EyeTime;
#endif
 vec4 u_Wake;
 vec4 u_Pulse;
};
uniform sampler2D u_Waves;
uniform sampler2D u_Shore;
`
export const sunlight=`
uniform sampler2D u_Sun;
vec3 lit(vec3 color,vec3 p){
 vec2 uv=(p.xz+p.y*vec2(${sunX},${sunZ}))/${span.toFixed(1)}+.5;
 // Filter visibility instead of blending the caster height with the ground.
 const float size=${shadowSize.toFixed(1)};
 vec2 grid=uv*(size-1.);
 vec2 base=(floor(grid)+.5)/size;
 vec2 f=fract(grid);
 vec4 high=vec4(
   textureLod(SAMPLER_2D(u_Sun),base,0.).r,
   textureLod(SAMPLER_2D(u_Sun),base+vec2(1.,0.)/size,0.).r,
   textureLod(SAMPLER_2D(u_Sun),base+vec2(0.,1.)/size,0.).r,
   textureLod(SAMPLER_2D(u_Sun),base+vec2(1.)/size,0.).r);
 vec4 shade=smoothstep(.48,1.95,high*127.5-p.y);
 float shadow=mix(mix(shade.x,shade.y,f.x),mix(shade.z,shade.w,f.x),f.y);
 return color*mix(vec3(1.),vec3(.64,.74,.88),shadow);
}
`

export const ripples=`
// Both layers use distances in metres, with a second wind direction to
// break repetition. Explicit LOD avoids undefined derivatives at the horizon.
vec3 ripples(vec2 p,float t,float lod) {
 vec3 a=textureLod(SAMPLER_2D(u_Waves),p/13.+t*vec2(.018,-.048),lod).rgb;
 vec3 b=textureLod(SAMPLER_2D(u_Waves),vec2(-p.y,p.x)/5.+t*vec2(.065,.031),lod+1.38).rgb;
 return (a-.5)+.52*vec3(b.g-.5,.5-b.r,b.b-.5);
}
`
const horizonVertex=`
out vec3 v_Ray;
void main(){
 vec2 xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
#if GFX_CLIPSPACE_NEAR_ZERO()
 gl_Position=vec4(xy,0.,1.);
#else
 gl_Position=vec4(xy,-1.,1.);
#endif

 vec4 p=UnpackMatrix(u_Matrix)*vec4(xy,.5,1.);
 v_Ray=p.xyz/p.w-u_EyeTime.xyz;
}`

// The same surface calculation runs on reflected geometry and open water.
// Mirroring in world space keeps stereo parallax without extra eye buffers.
export class Water extends DeviceProgram {
  constructor(style:WaterStyle,reflection=false){
    super()
    const {x,z,span}=style.bounds
    this.both=sceneUniforms+sunlight
    this.vert=reflection?`
layout(location=0) in vec3 a_Pos;
layout(location=1) in vec3 a_Color;
out vec3 v_Ray;
out vec3 v_Reflection;
void main(){
 vec3 p=a_Pos*${islandScale};
 // Anchor the waterline and shear reflected silhouettes as the swell passes.
 float sway=min(.55,p.y*.085)*${style.chop.toFixed(2)};
 p.xz+=sway*vec2(sin(1.8*p.y+.7*p.z+u_EyeTime.w*1.6),sin(p.y+p.x*.54-u_EyeTime.w));
 p.y=-p.y;
 gl_Position=UnpackMatrix(u_Matrix)*vec4(p*100.,1.);
 v_Ray=p*100.-u_EyeTime.xyz;
 v_Reflection=a_Color;
}`:horizonVertex
    this.frag=ripples+`
in vec3 v_Ray;
${reflection?'in vec3 v_Reflection;':''}
const vec3 haze=${rgb(style.horizon)};
const vec3 sky=${rgb(style.sky)};
const vec3 light=${rgb(style.sun)};
${style.planet?`
vec3 planet(vec3 c,vec3 ray){
 vec3 axis=normalize(vec3(1.,.33,-.49));
 vec3 east=normalize(cross(axis,vec3(0.,1.,0.)));
 vec2 q=vec2(dot(ray,east),dot(ray,cross(east,axis)))*5.2;
 float d=dot(q,q);
 if(dot(ray,axis)<0. || d>4.)return c;
 float y=q.y-.26*q.x;
 float ring=length(vec2(q.x,y*4.));
 if(d<1.){
   float u=sqrt(1.-d);
   float l=max(0.,dot(vec3(q,u),vec3(-.8,.52,.21)));
   c=mix(vec3(.21,.13,.31),vec3(.99,.56,.41),l);
   c+=.055*sin(23.*y)+.14*pow(d,5.);
 }
 if(ring>1.24 && ring<1.86 && (d>1.||y<0.))c=mix(c,vec3(.95,.74,.61),.5+.23*cos(39.*ring));
 return c;
}`:''}
${style===polar?`
// A directional curtain shared between the sky and the reflected wave ray.
vec3 lights(vec3 ray){
 float x=ray.x+.31*ray.z;
 float t=u_EyeTime.w*.07;
 float y=ray.y-.29-.1*sin(5.*x+t)-.052*sin(12.*x-t);
 float band=smoothstep(-.035,.025,y)*(1.-smoothstep(0.,.29,y));
 float veil=.79+.12*sin(x*94.+t)+.09*sin(x*168.-t*2.);
 return mix(vec3(.02,.96,.62),vec3(.48,.2,.83),smoothstep(.015,.18,y))*band*veil;
}`:''}
void main(){
 vec3 r=normalize(v_Ray);
 vec3 sun=normalize(vec3(${style.direction.map(v=>v.toFixed(4)).join(',')}));
 float alignment=max(0.,dot(r,sun));
 vec3 c=mix(haze,sky,smoothstep(0.,.68,r.y));
 ${style.rain?`
 vec2 cloud=r.xz/(.19+max(0.,r.y))*.21;
 float cover=textureLod(SAMPLER_2D(u_Waves),cloud+u_EyeTime.w*.004,3.).b;
 c+=.27*(cover-.5)*smoothstep(.02,.48,r.y);`:style===polar||style.night?`
 if(r.y>0.){
   vec2 stars=r.xz/(.23+r.y)*115.;
   float lum=fract(52.982*fract(dot(floor(stars),vec2(.06711,.00584))));
   c+=${style===polar?'lights(r)+':''}smoothstep(.989,1.,lum)*(1.-smoothstep(.04,.23,length(fract(stars)-.5)));
   c+=light*(.15*pow(alignment,48.)+smoothstep(.9991,.99923,alignment));
   ${style.planet?'c=planet(c,r);':''}
 }`:style===sunset?`
 c=mix(c,vec3(.99,.32,.58),.48*exp(-65.*(r.y-.23)*(r.y-.23)));
 c+=light*(.24*pow(alignment,12.)+smoothstep(.996,.9966,alignment));`:`
 c+=light*(.18*pow(alignment,14.)+smoothstep(.998,.9985,alignment));`}
 vec2 p=(u_EyeTime.xz-r.xz*u_EyeTime.y/min(-.001,r.y))*.01;
 float footprint=max(length(dFdx(p)),length(dFdy(p)));
 if(r.y<0.){
   float t=u_EyeTime.w;
   vec3 w=ripples(p,t,log2(max(.001,footprint*19.7)));
   vec3 n=normalize(vec3(w.x*.34*${style.chop.toFixed(2)},1.,w.y*.24*${style.chop.toFixed(2)}));
   vec3 bounce=reflect(r,n);
   float facing=clamp(-dot(n,r),0.,1.);
   float fresnel=.055+.86*pow(1.-facing,4.);
   vec2 uv=(p-vec2(${x.toFixed(1)},${z.toFixed(1)}))/${span.toFixed(1)}+.5;
   float bank=textureLod(SAMPLER_2D(u_Shore),uv,0.).r*16.;
   float shallows=1.-smoothstep(0.,14.,bank+1.6*w.z);
   vec3 body=mix(${rgb(style.deep)},${rgb(style.shelf)},.12+.88*shallows);
   body+=vec3(.025,.105,.082)*(w.z+w.x);
   vec3 reflected=mix(haze,sky,smoothstep(0.,.69,bounce.y));
   ${style.planet?'reflected=planet(reflected,bounce);':''}
   ${style===polar?'reflected+=lights(bounce)*.78;':''}
   ${reflection?`
   float range=length(v_Ray)*.01;
#ifdef LAKE_STEREO
   float weight=(1.-smoothstep(34.,72.,range))*(1.-smoothstep(8.,16.,u_EyeTime.y*.01));
#else
   float weight=(1.-smoothstep(44.,105.,range))*(1.-smoothstep(8.,16.,u_EyeTime.y*.01));
#endif
   reflected=mix(reflected,v_Reflection,weight*smoothstep(-.15,.14,bounce.y*.42+w.z*.56+w.x*.45));
   `:''}
   c=mix(body,reflected,fresnel);
   float shine=max(0.,dot(bounce,sun));
   ${style.rain?`
   if(footprint<.14){
     vec2 cell=p*1.75;
     vec2 hash=fract(floor(cell)*vec2(.3183,.3679));
     float phase=fract(t*2.6+fract(dot(hash,hash.yx+7.3))*5.);
     vec2 q=fract(cell)-.31-.38*fract(hash*13.);
     float ring=abs(length(q)-phase*.34);
     c+=.37*(1.-phase)*(1.-smoothstep(.01,.058,ring))*(1.-smoothstep(.03,.14,footprint));
   }`:`c+=light*(.14*pow(shine,18.)+.98*pow(shine,430.));`}
   float crest=bank+.65*w.z+.23*sin(t*1.9+p.x*.7+p.y*.45);
   float foam=(1.-smoothstep(.05,.68,crest))*(.42+.45*w.z);
   float sparkle=smoothstep(.49,.71,w.x+.47*w.z)*smoothstep(.03,.24,-r.y);
   foam+=sparkle*.65;
   vec2 delta=p-u_Wake.xy;
   float speed=length(u_Wake.zw);
   if(speed>.08 && dot(delta,delta)<100.){
     vec2 forward=u_Wake.zw/speed;
     float aft=2.05-dot(delta,forward);
     float beam=abs(dot(delta,vec2(forward.y,-forward.x)));
     float edge=beam-.19-.39*aft+.14*w.x;
     float trail=smoothstep(0.,.55,aft)*(1.-smoothstep(1.,9.,aft))*min(1.,speed*.32);
     float bow=1.-smoothstep(.0,.11+.044*max(aft,0.),abs(edge));
     float fringe=1.-smoothstep(.0,.08+.025*max(aft,0.),abs(edge-.32));
     foam+=trail*(bow+.38*fringe)*(.67+w.z);
   }
   c=mix(c,${rgb(style.foam)},clamp(foam,0.,.93));
   c=lit(c,vec3(p.x,0.,p.y));
   ${style.planet?`
   // A wave of light travels away from the actual crossing on the water.
   // Both eyes and the reflection pass use the same world-space origin.
   if(u_Pulse.w!=0.){
     float age=u_Pulse.z;
     float front=length(p-u_Pulse.xy)-age*16.+.23*w.x;
     float band=1.-smoothstep(.13,1.15,abs(front));
     float glow=1.-smoothstep(.0,4.,abs(front+1.2));
     float fade=smoothstep(0.,.12,age)*(1.-smoothstep(.55,1.6,age));
     vec3 tint=u_Pulse.w>0.?vec3(1.,.63,.09):vec3(.1,.94,1.);
     c+=tint*fade*(.66*band+.27*glow);
   }`:''}
   c=mix(c,haze,.27*smoothstep(-.025,0.,r.y));
 }
 gl_FragColor=vec4(c,1.);
}`
  }
}

// Wrap a fixed number of drops around the boat. Both eyes see the same
// world-space streaks and the opaque scene occludes them.
export class Rain extends DeviceProgram {
  override both=sceneUniforms
  override vert=`
out float v_Opacity;
void main(){
 int corner=gl_VertexID%3;
 float id=float(gl_VertexID/3)+1.;
 vec3 seed=fract(id*vec3(.1031,.11369,.13787));
 seed+=dot(seed,seed.yzx+19.19);
 seed=fract((seed.xxy+seed.yzz)*seed.zyx);
 float y=fract(seed.y-u_EyeTime.w*(.94+seed.x*.24))*9.;
 vec2 offset=mod(seed.xz*30.-u_Wake.xy+vec2(15.-y*.16,15.),30.)-15.;
 float d=length(offset);
 vec2 side=vec2(offset.y,-offset.x)/max(.1,d);
 float width=.009+.0011*d;
 vec3 p=vec3(u_Wake.x+offset.x,y,u_Wake.y+offset.y);
 p.xz+=side*(corner==0?-width:corner==1?width:0.);
 if(corner==2)p+=vec3(-.075,.47,0.);
 v_Opacity=(corner==2?0.:.52)*smoothstep(1.,3.,d)*(1.-smoothstep(10.,15.,d));
 gl_Position=UnpackMatrix(u_Matrix)*vec4(p*100.,1.);
}`
  override frag=`
in float v_Opacity;
void main(){
 gl_FragColor=vec4(.84,.94,1.,v_Opacity);
}`
}
