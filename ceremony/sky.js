// Star charts shared by the ceremony and the keepsake.
const Celestial=(()=>{
const P=Math.PI*2,S=Math.sin,C=Math.cos,clip=x=>Math.min(1,Math.max(x,0)),ease=x=>(x=clip(x),x*x*(3-2*x))
let seed=221
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),N=()=>r()+r()+r()+r()-2
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const colors=['#79abff','#8deaff','#ffcd79','#faf4db','#d6b0ff','#ffadbd','#ffffff','#5365df']
const sprites=colors.map(col=>{
 let c=surface(96,96),g=c.getContext('2d'),a=g.createRadialGradient(48,48,0,48,48,48)
 ;[[0,'ff'],[.06,'ce'],[.16,'68'],[.36,'26'],[.7,'08'],[1,'00']].forEach(([k,v])=>a.addColorStop(k,col+v))
 g.fillStyle=a;g.fillRect(0,0,96,96);return c
})
function glow(g,x,y,d,i=3,a=1){g.globalAlpha=clip(a);g.drawImage(sprites[i],x-d/2,y-d/2,d,d)}
function star(g,x,y,d,i=3,a=1){
 glow(g,x,y,4*d,i,a*.58);glow(g,x,y,d,6,a);g.globalAlpha=clip(a*.82);g.fillStyle=colors[i]
 g.beginPath();for(let j=0;j<8;j++){let f=j%2?.055:j%4?.85:.56;g.lineTo(x+d*C(j*P/8)*f,y+d*S(j*P/8)*f)}g.fill()
}
function sky(c){
 const w=c.width=Math.min(2400,Math.max(1050,innerWidth*1.35)),h=c.height=Math.min(2200,w*innerHeight/innerWidth),g=c.getContext('2d')
 seed=20765;g.fillStyle='#02040d';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter'
 glow(g,.51*w,.46*h,w*1.48,7,.32)
 // Broken filaments, distant suns and diffuse dust along the two banks
 for(let side of [-1,1]){
  for(let j=0;j<780;j++){
   let t=r()*1.32-.18,arm=j%4,a=t*7+arm*.45,dx=.014*N(),dy=N()*.038
   let xx=t-.5,yy=.31-.63*t+.08*S(a)+.023*S(23*t+arm)+.02*C(54*t)+.026*arm
   let x=w*(.5+side*(xx+dx)),y=h*(.47+side*(yy+dy-.18))
   let power=(.09+.89*Math.pow(Math.abs(xx)*1.72,1.9))*(.45+r()*.78)
   let col=side===1?(j%5?0:1):(j%3?7:4)
   glow(g,x,y,w*(.035+.21*r()),col,power*.044)
   for(let m=0;m<64;m++){
    let k=r(),s=1.6+r()**7*6,u=x+w*N()*.054*k,v=y+h*N()*.046*k-(u-x)*.29
    glow(g,u,v,s,m%5?col:6,power*(.35+r()*.76));if(m%19===0)glow(g,u,v,r()*42+9,col,.19*power)
   }
  }
 }
 for(let j=0;j<3750;j++){
  let x=r()*w,y=r()*h,z=r()**12,col=j%10===0?2:j%2?0:6
  glow(g,x,y,1.3+z*5,col,.39+.56*r())
  if(z>.66)glow(g,x,y,11+z*11,col,.21)
  if(z>.975)star(g,x,y,4+8*r(),col,.74)
 }
 g.globalAlpha=1
}
function drift(c){
 let g=c.getContext('2d'),v=Array.from({length:190},()=>[r(),r(),r()**3,r()*P]),last=0
 function frame(ms){requestAnimationFrame(frame);if(ms-last<32)return;last=ms
  let w=innerWidth,h=innerHeight,t=ms/1000;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter'
  for(let [x,y,k,a] of v){
   let u=x*w+12*k*S(t*.32+a),b=h*(1-((y+t*.019*k)%1))
   glow(g,u,b,2+k*9,k>.7?2:0,.5+.4*S(t*1.8+a))
   if(k>.96)star(g,u,b,6,3,.4+.38*S(t*2+a))
  }
  let u=(t%7)/1.65;if(u<1){let x=w*(.9-.6*u),y=h*(.06+.38*u)
   let l=g.createLinearGradient(x,y,x+w*.115,y-h*.073);l.addColorStop(0,'#f9efd9');l.addColorStop(1,'#98baff00')
   g.strokeStyle=l;g.globalAlpha=.8*S(u*Math.PI);g.beginPath();g.moveTo(x,y);g.lineTo(x+w*.115,y-h*.073);g.stroke();glow(g,x,y,13,3,S(u*Math.PI))
  }
 }
 frame(0)
}
function emblem(){
 let c=surface(1280,620),g=c.getContext('2d')
 g.font='410px Georgia,"Times New Roman",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('21',640,340)
 let b=g.getImageData(0,0,c.width,c.height).data;g.clearRect(0,0,1280,620);g.globalCompositeOperation='lighter'
 glow(g,640,320,1100,0,.26)
 for(let i=0;i<74500;i++){
  let x=390+r()*500|0,y=110+r()*400|0;if(!b[4*(1280*y+x)+3])continue
  let f=r()**9;glow(g,x+N()*f*12,y+N()*f*12,3+5*r(),r()<.5?3:y>290?2:6,.54+r()*.4)
  if(f>.989)glow(g,x,y,42,2,.19)
 }
 for(let k=0;k<3;k++){
  g.save();g.translate(640,309);g.rotate(-.257+.023*k)
  g.lineWidth=1.2;g.strokeStyle='#f7d798';g.globalAlpha=.37-k*.11;g.beginPath();g.ellipse(0,0,517+k*31,144+k*19,0,0,P);g.stroke()
  for(let j=0;j<3570;j++){let a=r()*P,z=r()**4*42
   glow(g,(517+k*31)*C(a)+z*N(),(144+k*19)*S(a)+N()*z,2+5*r(),j%2?2:0,.65-k*.14)
  }g.restore()
 }
 for(let [x,y,d] of [[154,450,34],[1062,108,26],[849,390,23],[532,180,18]])star(g,x,y,d,2)
 return c
}
function orbit(g,x,y,w,t,a=1){
 g.save();g.translate(x,y);g.rotate(-.257);g.globalCompositeOperation='lighter'
 for(let i=0;i<3;i++){let b=t*.48+i*P/3
 for(let j=1;j<=92;j++){
 let u=j/92,v=b-u*.68,dr=.004*w*S(41*j+i)*u
 glow(g,.404*w*C(v)+dr,.113*w*S(v)+dr*C(j*1.6),w*(.005+.006*(1-u)),[1,2,4][i],a*.79*(1-u)**2)
 }
 star(g,.404*w*C(b),.113*w*S(b),w*(.014+.008*S(b)),[1,2,4][i],a)}
 g.restore()
}
function init(){
 let bg=document.querySelector('#sky');if(bg){let paint=()=>sky(bg);paint();addEventListener('resize',paint)}
 let mist=document.querySelector('#mist');if(mist)drift(mist)
}
return {glow,star,sky,drift,init,emblem,orbit,ease,clip,colors}
})()
