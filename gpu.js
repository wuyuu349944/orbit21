const gpu=(()=>{
const canvas=document.createElement('canvas')
const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false})
if(!gl)return null
try{
const program=gl.createProgram()
function shader(type,src){
 const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
 gl.attachShader(program,s)
}
shader(gl.VERTEX_SHADER,`#version 300 es
precision highp float;
layout(location=0) in vec4 point;
layout(location=1) in vec4 info;
uniform vec4 view,cam;
uniform vec3 rot;
uniform vec2 screen;
uniform vec3 palette[14];
out vec3 light;
vec2 spin(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
void main(){
 float x=point.x,y=point.y,z=point.z,s=info.x,b=info.y,t=info.z,q=info.w;
 float k=cam.x,tm=cam.y,d=cam.z,F=view.z;
 gl_Position=vec4(3.,3.,0.,1.);gl_PointSize=1.;light=vec3(0.);
 vec2 uv;float l;
 if(k==3.){
 float a=x*2.65+tm*1.15+q*.96;
 y+=.32*sin(a)+.12*sin(1.85*a+q+tm*.47)+q*.21;
 z+=.18*cos(a)+.09*sin(5.*x+tm);
 if(t<.65){float lift=fract(t/.65+tm*.26);y-=lift*.85;x+=.1*sin(lift*5.+t);b*=sin(lift*3.14);}
 b*=1.07*clamp((1.87-abs(x))*2.1,0.,1.)*(.89+.11*cos(a));
 }
 if(k==2.&&q<0.){
 float r=length(vec2(x,y));if(r<.19||d<=.55)return;
 b*=(s>7.?.68:1.)*(.52-.37*y/r+.11*x/r)*(.77+.23*cos(t+tm*2.))*clamp((d-.55)*1.6,0.,1.);
 uv=vec2(x,y);l=F/d;
 }else{
 vec2 xz=vec2(x,z);
 if(k==2.){float a=tm*.47/(q+.25);xz=spin(xz,a);b*=s>7.?.52:1.45+.25*cos(a+t);}
 xz=spin(xz,rot.x);
 vec2 yz=spin(vec2(y,xz.y),-rot.y);
 float depth=d+yz.y;if(depth<.035)return;
 uv=vec2(xz.x,yz.x);
 if(k==2.){
 float fade=clamp((d-.45)*1.5,0.,1.);
 if(depth>d){uv.y-=.22*exp(-uv.x*uv.x/.14)*min(1.,(depth-d)*5.)*fade;b*=mix(1.,clamp((length(uv)*d/depth-.205)*14.,0.,1.),fade);}
 else b*=1.+.18*sin(uv.x*5.+tm);}
 l=F/depth;b*=(.8+.2*sin(t+tm*5.))*min(1.,depth*3.);
 }
 vec2 xy=(view.xy+spin(uv,rot.z)*l)/screen;
 gl_Position=vec4(xy*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
 gl_PointSize=clamp(s*min(5.,l/440.),1.45,s>70.?145.:86.);
 light=palette[int(point.w)]*min(1.,b*view.w*cam.w);
}`)
shader(gl.FRAGMENT_SHADER,`#version 300 es
precision mediump float;
in vec3 light;
out vec4 frag;
void main(){
 float r=length(gl_PointCoord*2.-1.);
 float v=max(0.,exp(-5.0*r)-.00674);
 frag=vec4(light*v,0.);
}`)
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
gl.useProgram(program);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,1)
const u=Object.fromEntries(['view','cam','screen','rot','palette'].map(n=>[n,gl.getUniformLocation(program,n)]))
gl.uniform3fv(u.palette,colors.flatMap(x=>x.slice(1).match(/../g).map(v=>parseInt(v,16)/255)))
canvas.style.cssText='pointer-events:none;mix-blend-mode:screen;position:fixed;inset:0'
c.after(canvas)
let cache=new Map(),avg=17,quality=1
return {canvas,clear(dt){
 avg=.95*avg+.05*dt
 if(avg>38)quality=.6;else if(avg<24)quality=1
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 gl.clear(gl.COLOR_BUFFER_BIT)
},paint(k,dust,x,y,F,d,a,b,step){
 if(gl.isContextLost())return false
 if(!cache.has(k)){
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dust.flat()),gl.STATIC_DRAW);cache.set(k,buf)
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,cache.get(k))
 for(let j=0;j<2;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,4,gl.FLOAT,false,32,j*16)}
 const fraction=step===1?quality:.35*quality
 gl.uniform2f(u.screen,w,h);gl.uniform4f(u.view,x,y,F,brightness)
 gl.uniform4f(u.cam,k,clock,d,Math.min(2.3,1/fraction))
 gl.uniform3f(u.rot,a+(k===0?clock*.55:.18*S(clock)),b+[.49,0,-.16,-.06][k]+.08*S(clock),[-.32,0,-.22,-.18][k])
 gl.drawArrays(gl.POINTS,0,Math.floor(dust.length*fraction))
 if(k===0&&d>.3){let fade=brightness*Math.min(1,(d-.3)*1.8);dot(x,y,F/d*.83,1,.48*fade);dot(x,y,F/d*.22,12,.8*fade)}
 return true
}}
}catch(e){console.warn(e);return null}
})()
