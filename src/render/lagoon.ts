import { islandScale } from './solar'
import { DeviceProgram } from '../noclip/Program'
import { type WaterStyle, polar, sunset, rgb, ripples, sceneUniforms, sunlight } from './water'

export class Sunlight extends DeviceProgram {
  override both=sceneUniforms+sunlight
  override vert=`
layout(location=0) in vec4 a_Pos;
layout(location=1) in vec4 a_Color;
out vec4 v_Surface;
out vec4 v_Tint;
void main(){
 vec3 p=a_Pos.xyz*${islandScale};
 gl_Position=UnpackMatrix(u_Matrix)*vec4(p*100.,1.);
 vec3 d=p-u_EyeTime.xyz;
 v_Surface=vec4(p,a_Color.a);
 v_Tint=vec4(a_Color.rgb,dot(d,d));
}`
  constructor(style:WaterStyle){
    super()
    const city=style===sunset,fjord=style===polar
    this.frag=ripples+`
const vec3 haze=${rgb(style.horizon)};
in vec4 v_Surface;
in vec4 v_Tint;
void main(){
 vec3 c=v_Tint.rgb;
 vec2 p=v_Surface.xz;
 float material=v_Surface.w;
 vec2 footprint=fwidth(p);
 ${city?` if(material>.05 && material<.08){
   float dunes=sin(dot(p,vec2(1.84,.76))+.5*sin(p.y*2.1));
   c*=1.+.044*dunes*(1.-smoothstep(.2,1.,max(footprint.x,footprint.y)));
 }else if(material>.11 && material<.14){
   vec2 pane=vec2((p.x+p.y)*.48,(v_Surface.y-5.19)/3.5);
   vec2 d=abs(fract(pane)-.5);
   float glass=(1.-smoothstep(.405,.47,d.x))*(1.-smoothstep(.28,.37,d.y));
   float room=fract(dot(floor(pane),vec2(.317,.429)));
   vec3 tint=mix(c+vec3(.07,.07,.14),vec3(1.,.72,.38),smoothstep(.78,.82,room));
   c=mix(c*.57,tint,glass);
 }else `:''}if(material>.1 && v_Tint.w<3600.){
   float detail=1.-smoothstep(144.,3600.,v_Tint.w);
   if(material>.9){
     vec3 w=ripples(p,u_EyeTime.w,log2(max(.001,max(footprint.x,footprint.y)*20.)));
     c+=detail*(vec3(.045,.16,.19)*w.z+vec3(.12,.28,.32)*smoothstep(.22,.57,w.y));
   }else if(material>.82){
     float stream=v_Surface.y*2.6+u_EyeTime.w*8.+sin(dot(p,vec2(4.,5.)));
     c+=.085*sin(stream)+.08*sin(.37*stream);
   }else{
     vec2 tile=p*vec2(1.1,2.);
     tile.x+=.5*mod(floor(tile.y),2.);
     vec2 d=abs(fract(tile)-.5);
     float fade=1.-smoothstep(.035,.24,max(footprint.x,footprint.y*2.));
     float seam=smoothstep(.44,.5,max(d.x,d.y))*fade;
     float grain=fract(dot(floor(tile),vec2(.391,.729)))-.5;
     c*=1.+detail*(.055*grain-(material>.65?.015:.15)*seam);
   }
 }
 ${style.strata?`
 float band=v_Surface.y*.54+sin(dot(p,vec2(.052,.029)))+.05*dot(p,vec2(-1.,.49));
 float layer=.065*sin(band)+.035*sin(3.8*band)+.09*smoothstep(.84,.93,sin(.34*band));
 c+=vec3(layer,layer*.72,layer*.45)*smoothstep(2.,6.,v_Surface.y);`:''}
 c=lit(c,v_Surface.xyz);
 ${fjord?`
 if(v_Tint.r>.96 && v_Tint.g>.72)c=vec3(1.,.82,.41);
 else c*=vec3(.67,.79,.98);`:style.night?`
 if(v_Tint.g>.67 && (v_Tint.r>.75||v_Tint.b>.9))c=v_Tint.rgb*1.25;
 else c*=vec3(.89,.76,.94);`:''}
 gl_FragColor=vec4(mix(c,haze,min(.98,v_Tint.w*${style.rain?'.000023':'.0000035'})),1.);
}`
  }
}
