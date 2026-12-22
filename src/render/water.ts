import { DeviceProgram } from '../noclip/Program'
import { GfxShaderLibrary } from '../noclip/gfx/helpers/GfxShaderLibrary'

const common = GfxShaderLibrary.MatrixLibrary + `
layout(std140) uniform ub_Lake {
 Mat4x4 u_Matrix;
 vec4 u_EyeTime;
};
vec3 haze = vec3(1.,.76,.62);
`

export class Water extends DeviceProgram {
  override both=common
  override vert=`
out vec3 v_Ray;
void main(){
 vec2 xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(xy,1.,1.);
 vec4 p=UnpackMatrix(u_Matrix)*vec4(xy,0.5,1.);
 v_Ray=p.xyz/p.w-u_EyeTime.xyz;
}`
  override frag=`
in vec3 v_Ray;
void main(){
 vec3 ray=normalize(v_Ray);
 float sun=length(ray-normalize(vec3(.178,.297,-1.)));
 float elevation=smoothstep(0.,.69,ray.y);
 vec3 sky=mix(haze,vec3(.19,.355,.60),elevation);
 sky+=vec3(.18,.08,.012)*exp(-sun*4.5);
 sky=mix(vec3(1.,.98,.81),sky,smoothstep(.068,.071,sun));
 if(ray.y<0.){
   vec2 p=(u_EyeTime.xz-ray.xz*u_EyeTime.y/ray.y)*.01;
   float t=u_EyeTime.w;
   float ripple=sin(24.*p.y+sin(3.*p.x)+t)+sin(14.*p.y+1.9*p.x-t*.7);
   float stripe=abs(ray.x-.195+.038*ripple);
   float glow=(1.-smoothstep(.015,.22,stripe))*step(ray.z,0.);
   sky=mix(vec3(.035,.215,.29),vec3(.56,.74,.78),smoothstep(-.58,0.,ray.y));
   sky=mix(sky,haze,smoothstep(-.16,.015,ray.y));
   sky+=.019*ripple+glow*vec3(.66,.43,.21)*(.62+.38*ripple)*smoothstep(-.65,0.,ray.y);
 }
 gl_FragColor=vec4(sky,1.);
}`
}
export class Shore extends DeviceProgram {
  override both=common
  override vert=`
layout(location=0) in vec3 a_Pos;
layout(location=1) in vec3 a_Color;
out vec3 v_Color;
out vec3 v_Pos;
void main(){
 vec3 p=a_Pos;
 p.y*=u_EyeTime.w;
 gl_Position=UnpackMatrix(u_Matrix)*vec4(p*100.,1.);
 float fog=1.-exp(-.000048*dot(p-u_EyeTime.xyz,p-u_EyeTime.xyz));
 v_Color=mix(a_Color,haze,min(.93,fog));
 v_Pos=p;
}`
  override frag=`
in vec3 v_Color;
in vec3 v_Pos;
void main(){
 vec3 color=v_Color;
 if(u_EyeTime.w<0.){
   float f=abs(u_EyeTime.y)/(abs(u_EyeTime.y)+abs(v_Pos.y));
   vec2 p=mix(u_EyeTime.xz,v_Pos.xz,f);
   float r=sin(28.*p.y+sin(p.x*3.))+sin(16.*p.y-2.*p.x);
   color=mix(color,vec3(.19,.46,.57),.42+.09*r);
   float y=(v_Pos.y-u_EyeTime.y)/distance(v_Pos,u_EyeTime.xyz);
   vec3 water=mix(vec3(.035,.215,.29),vec3(.56,.74,.78),smoothstep(-.58,0.,y));
   color=mix(color,water,smoothstep(.075,.46,-y+.019*r));
 }
 gl_FragColor=vec4(color,1.);
}`
}
