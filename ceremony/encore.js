// Positions are in viewport fractions. Cue times are tied to the downbeats.
const Encore=(()=>{
 const {glow,star,ease,clip,orbit,colors}=Celestial,TAU=2*Math.PI
 const cues=[
 [0,.199,.32,.235,2],[.24,.804,.31,.227,1],[1.27,.102,.56,.137,4],[1.51,.896,.58,.151,2],
 [2.54,.32,.19,.16,0],[2.73,.68,.2,.162,3],[3.81,.15,.225,.237,4],[4.02,.85,.26,.225,1],
 [5.08,.50,.345,.355,2],[5.49,.077,.42,.174,2],[5.71,.923,.42,.18,2],
 [6.35,.245,.54,.16,1],[6.6,.755,.52,.185,4],[7.61,.173,.229,.242,2],[7.8,.85,.245,.225,2],
 [8.89,.377,.183,.15,4],[9.04,.623,.19,.16,1],
 [10.15,.126,.426,.178,1],[10.3,.874,.43,.18,4],[10.55,.273,.29,.255,2],[10.65,.727,.29,.255,2]]
 let shells=[],stamp=0,card,finale=false
 function shell(x,y,rad,col,willow,t){
  let pts=[],n=willow?237:169
  for(let i=0;i<n;i++){
   let a=TAU*i*.618034,z=1-2*i/n,r=rad*(.85+.18*R())*Math.sqrt(1-z*z),k=i%9===0?3:col
   if(i%4===0){r*=.52;k=col===2?0:2}
   pts.push([r*C(a),r*S(a),k,.68+R()*.32,1.6+R()*1.48,R()*6])
  }
  shells.push({x,y,rad,pts,t,col,willow,life:willow?2.86:2.01})
  parent.sweep(rad/H*.49,false,1.42)
 }
 function trail(g,x,y,x2,y2,w,col,light){
  g.globalAlpha=clip(light);g.lineWidth=w;g.strokeStyle=colors[col];g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()
 }
 function rocket(g,x,y,u,sx,sy,col,n){
  let xx,yy
  for(let k=0;k<34;k++){
   let v=clip(u-k*.008),a=v*(1.62-.62*v),px=sx+(x-sx)*a+S(v*Math.PI)*H*.037*S(n*47),py=sy+(y-sy)*a
   if(k)trail(g,px,py,xx,yy,1.75-k*.042,3,(1-k/34)**2)
   else star(g,px,py,14,col)
   glow(g,px+S(k*13+n)*k*.23,py,7,col,.64*(1-k/34));xx=px;yy=py
  }
 }
 function paint(g,t){
  let d=Math.min(W,H)
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=.48*ease((t+.8)/1.1)*(1-ease((t-12)/1.8));g.fillStyle='#010316';g.fillRect(0,0,W,H);g.restore()
  if(t>=8.75&&t<12.6){
   for(let i=0;i<84;i++){
    let u=(t-8.75-(i%7)*.18-(i%3)*.11)/2.1
    if(u<=0||u>=1)continue
    let side=i%2===0?1:-1,k=i/84,base=W*(.5+side*.31),speed=H*(.57+.39*(((i*11)%23)/23))
    for(let j=0;j<26;j++){
     let a=Math.max(0,u-.009*j),x=base+(k-.5)*W*.47*a*side,y=H*1.05-speed*(2.06*a-1.4*a*a)
     glow(g,x+S(i*72+j)*j*.15,y,j?6:15,j%5?2:3,(1-j/26)*(1-u*u))
    }
   }
  }
  for(let j=0;j<cues.length;j++){
   let [t0,x,y,r,col]=cues[j],u=t-t0
   if(u<0&&u>-.94){
    let [sx,sy]=j<2?wick(j):[W*(.5+(x-.5)*.73),H*1.02]
    rocket(g,x*W,y*H,1+u/.94,sx,sy,col,j)
   }
   if(u>=0&&u<.8&&stamp<=j){stamp=j+1;shell(W*x,H*y,r*d*1.21,col,col===2,time-u)}
  }
  for(let e of shells){
   let {x,y,rad,pts,col,willow,life}=e,u=(time-e.t)/life
   if(u<0||u>1)continue
   glow(g,x,y,rad*3.5,col,.74*Math.exp(-u*5));if(u<.18)star(g,x,y,rad*.44,col,Math.exp(-u*27))
   let fac=1-Math.exp(-u*5),gravity=rad*(willow?1.37:.7)
   for(let [dx,dy,k,l,w,a] of pts){
    if(u>l)continue
    let alpha=(1-(u/l)**3)*(.82+.18*C(u*52+a)),px=x+dx*fac,py=y+dy*fac+gravity*u*u
    if(w>2.94&&u>.2&&C(u*51+a)>.47)star(g,px,py,8,k,alpha*.77);glow(g,px,py,w*5.6,k,alpha);glow(g,px,py,w*2.7,6,alpha)
    for(let j=1;j<=(willow?5:3);j++){
     let b=Math.max(0,u-(willow?.023:.019)*j),f=1-Math.exp(-b*5),xx=x+dx*f,yy=y+dy*f+gravity*b*b
     trail(g,px,py,xx,yy,w*(1-j*.148),k,alpha*(1-j*.16)*.97)
     if(willow&&u>.19&&S(a*120+u*84+j)>.52)glow(g,xx+4*C(a*j),yy,9,3,alpha)
     px=xx;py=yy
    }
   }
  }
  shells=shells.filter(e=>time-e.t<e.life)
  if(t>4.78){
   if(!card)card=Celestial.emblem()
   let u=ease((t-4.78)/1.35)*(1-ease((t-11.85)/1.37)),w=Math.min(.93*W,.97*H)*(.71+.29*ease((t-4.78)/1.35)+.025*S(t*1.6))
   g.globalAlpha=u;g.drawImage(card,(W-w)/2,H*.372-w*.242,w,w*.484);orbit(g,W/2,H*.372,w,t,u)
   for(let j=0;j<215;j++){
    let v=(t*.22+j*.728)%1,x=(j*.618%1)*W+18*S(t+j),y=(v*1.1-.1)*H
    glow(g,x,y,2+9*(j*.345%1),j%3?2:3,u*S(v*Math.PI)*(.64+.36*S(t*5+j*2)))
   }
  }
 }
 function gems(g){
  let t=time,spread=1-ease((t-.67)/1.94),d=Math.min(H,W)
  for(let i=0;i<3;i++){
   let col=[0,1,4][i],x,y
   for(let j=58;j>=0;j--){
    let b=Math.max(0,t-j*.008),r=(1-ease((b-.67)/1.94))*.378*d,a=i*TAU/3+b*1.65+b*b*.56
    x=.5*W+r*C(a);y=.47*H+r*.56*S(a)-.19*r*C(a)
    glow(g,x,y,13+22*spread,col,(1-j/60)*.27*spread)
    if(j%2===0)glow(g,x+S(j*91)*4,y+S(j*73)*4,6,3,spread*(1-j/60))
   }
   glow(g,x,y,165,col,spread*.74);g.save();g.translate(x,y);g.scale(spread,spread);g.rotate(.21*S(t*4+i))
   let w=15+4*S(i+5*t)
   let v=[[0,-32],[w,-3],[0,32],[-w,3],[2,4]]
   for(let j=0;j<4;j++){g.beginPath();for(let k of [j,(j+1)%4,4])g.lineTo(...v[k]);g.fillStyle=[6,col,3,col].map(k=>colors[k])[j];g.globalAlpha=[1,.78,.98,.99][j];g.fill()}
   g.restore()
  }
  let bright=Math.exp(-(((time-2.55)*4)**2))
  glow(g,W*.5,H*.47,d*1.7,0,bright);star(g,W*.5,H*.47,d*.31,3,bright)
  if(!finale&&time>2.22){finale=true;parent.sparkle()}
 }
 return {paint,gems,shell}
})()
