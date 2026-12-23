import * as THREE from 'three';
export const BEDS=[[-3,-14,2.6],[9,-15.5,2.3],[8.5,-12,2.0]];
export function createGames(lab,{pause,resume,state,save,toast}){
state.games??={};state.games.garden??=[null,null,null];
let savedView=null,active=null,overlay=null,frame=performance.now(),oldFree=null,worldGroup=null,planeY=0,leaf=null,pile=[],spawn=0,elapsed=0,caught=[],mx=0,score=0,session=0,wasHidden=false;
lab.world.flowerColours(BEDS,state.games.garden);
const css=document.createElement('style');css.textContent=`
.mg{position:fixed;inset:0;z-index:200;pointer-events:none;color:#705a70;font:14px system-ui}.mg button{pointer-events:auto;border:1px solid #9c796155;background:#fff8ebca;color:#6e576b;padding:11px 17px;border-radius:22px;margin:4px;font:14px system-ui;cursor:pointer;backdrop-filter:blur(12px)}.mg-top{position:absolute;top:25px;left:50%;transform:translateX(-50%);text-align:center;min-width:280px;background:#fff8edba;padding:17px 24px;border-radius:7px;border:1px solid #aa8f7240}.mg h2{font:400 24px Georgia,'Songti SC',serif;letter-spacing:4px;margin:0 0 8px}.mg-bottom{position:absolute;bottom:25px;left:50%;transform:translateX(-50%);text-align:center;width:min(730px,96vw);background:#fff8eb99;border:1px solid #aa8f7233;padding:15px;border-radius:8px;box-sizing:border-box}.mg .chosen{outline:2px solid #b99c78;outline-offset:2px}.mg-dots{display:flex;justify-content:center;gap:15px;margin:8px}.mg .pigment{width:40px;height:40px;border-radius:50%;padding:0;border:4px solid #fff7ea;box-shadow:0 0 0 1px #9e7c6760}.mg-result{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#fffaefed;border:1px solid #b1a08966;padding:32px;text-align:center;border-radius:6px;min-width:280px;pointer-events:auto}.mg canvas{width:180px;max-height:180px;object-fit:contain}.mg button:disabled{opacity:.4;cursor:default}.mg-status{min-height:20px;padding:6px}
`;document.head.append(css);
function el(tag,cls,parent,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;parent?.append(e);return e}
function button(parent,text,fn){const b=el('button','',parent,text);b.onclick=fn;return b}
function clearWorld(){if(worldGroup){lab.scene.remove(worldGroup);worldGroup.traverse(o=>{o.geometry?.dispose();if(o.material){for(const m of Array.isArray(o.material)?o.material:[o.material])m.dispose()}});worldGroup=null}pile=[];leaf=null}
function close(){session++;active=null;overlay?.remove();overlay=null;clearWorld();lab.follow.free=oldFree;if(savedView){lab.camera.position.copy(savedView.position);lab.camera.quaternion.copy(savedView.quaternion);lab.camera.updateMatrixWorld(true)}pressed.clear();resume();window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility)}
function visibility(){frame=performance.now();wasHidden=document.hidden}
function base(title,subtitle){savedView={position:lab.camera.position.clone(),quaternion:lab.camera.quaternion.clone()};pause();oldFree=lab.follow.free;document.exitPointerLock?.();overlay=el('div','mg',document.body);const top=el('div','mg-top',overlay);el('h2','',top,title);el('div','',top,subtitle);button(top,'返回漫步',close);return top}
function pointer(e){if(active==='petals')mx=THREE.MathUtils.clamp(e.clientX/innerWidth*2-1,-1,1)*3.6}
const C=['#ed9ab1','#f1b6c7','#dab5dc','#e8c899'];
function petal(col){const s=new THREE.Shape();s.moveTo(0,-.18);s.bezierCurveTo(-.25,-.08,-.18,.22,0,.25);s.bezierCurveTo(.18,.22,.25,-.08,0,-.18);return new THREE.Mesh(new THREE.ShapeGeometry(s,10),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}))}
function startPetals(){elapsed=0;score=0;caught=[];spawn=0;mx=0;frame=performance.now();wasHidden=false;
const top=base('接住一阵花雨','移动鼠标或按左右键，让叶子接住飘落的花瓣。');const stats=el('div','mg-status',top);active='petals';
const gy=lab.ground(11.4,-26.2);planeY=gy+1;
lab.follow.free={position:new THREE.Vector3(11.4,gy+4.5,-15),target:new THREE.Vector3(11.4,gy+3,-26.2)};
worldGroup=new THREE.Group();worldGroup.position.set(11.4,gy,-23.5);lab.scene.add(worldGroup);
const shape=new THREE.Shape();shape.moveTo(-.75,0);shape.quadraticCurveTo(0,.38,.75,0);shape.quadraticCurveTo(0,-.38,-.75,0);
leaf=new THREE.Mesh(new THREE.ShapeGeometry(shape,20),new THREE.MeshBasicMaterial({color:0x9faf80,side:THREE.DoubleSide}));leaf.position.set(0,1.1,0);leaf.rotation.x=-.5;worldGroup.add(leaf);
const vein=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.65,0,.01),new THREE.Vector3(.65,0,.01)]),new THREE.LineBasicMaterial({color:0xd3dab5}));leaf.add(vein);
const bottom=el('div','mg-bottom',overlay);el('span','',bottom,'金色花瓣会向两侧飘，接住可得 3 分。30 秒一轮，可重复游玩。');
window.addEventListener('pointermove',pointer);document.addEventListener('visibilitychange',visibility);
state.games.currentScore=0;
api.petalsStats=()=>stats.textContent='剩余 '+Math.max(0,Math.ceil(30-elapsed))+' 秒　·　'+score+' 分　·　'+caught.length+' 片';
}
function cardCanvas(){const c=document.createElement('canvas');c.width=800;c.height=1000;const x=c.getContext('2d');x.fillStyle='#f9f1e4';x.fillRect(0,0,800,1000);x.strokeStyle='#b5a08a';x.strokeRect(40,40,720,920);x.fillStyle='#857180';x.font='32px Georgia';x.textAlign='center';x.fillText('一阵花雨 · 我的21岁',400,145);
caught.forEach((color,i)=>{const t=i*2.399,rad=35*Math.sqrt(i),px=400+Math.cos(t)*rad,py=490+Math.sin(t)*rad; x.save();x.translate(px,py);x.rotate(t);x.globalAlpha=.65;x.fillStyle=color;x.beginPath();x.ellipse(0,0,17,30,.2,0,Math.PI*2);x.fill();x.restore()});
x.font='24px system-ui';x.fillText('接住了 '+caught.length+' 片花瓣 · '+score+' 分',400,860);x.font='20px Georgia';x.fillText('Watercolour · XXI',400,915);return c}
function endPetals(){active='petal-result';state.games.lastPetals={count:caught.length,score,colours:caught.slice()};state.games.best=Math.max(state.games.best||0,score);delete state.games.currentScore;save();clearWorld();
overlay.querySelector('.mg-bottom')?.remove();const result=el('div','mg-result',overlay);el('h2','',result,'把这一阵花雨收好');const c=cardCanvas();result.append(c);el('p','',result,'这一轮 '+score+' 分 · 最佳 '+state.games.best+' 分');
button(result,'保存花笺',()=>c.toBlob(b=>{if(!b)return;const a=document.createElement('a'),url=URL.createObjectURL(b);a.href=url;a.download='绘梦-花雨纪念笺.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}));
button(result,'再接一阵',()=>{close();startPetals()});button(result,'返回漫步',close);
}
function startGarden(){
const initial=state.games.garden.slice(),draft=initial.slice(),history=[];let selected=0,pigment=0;const palette=['#ecadbc','#86afcb','#eed080'];
base('给花园调一调颜色','选一种水彩，再点一簇花。再次上色会与原来的颜色混合。');active='garden';
const gy=lab.ground(5,-12);lab.follow.free={position:new THREE.Vector3(7,gy+14,2),target:new THREE.Vector3(3,gy,-14)};
const bottom=el('div','mg-bottom',overlay),swatches=el('div','mg-dots',bottom);
const info=el('div','mg-status',bottom,'还没有修改，可以先挑一种颜色。');
const pigmentButtons=palette.map((c,i)=>{const b=button(swatches,['玫瑰','天青','浅金'][i],()=>{pigment=i;paintButtons()});b.className='pigment';b.style.background=c;b.textContent='';b.title=['玫瑰水彩','天青水彩','浅金水彩'][i];b.setAttribute('aria-label',b.title);return b});
function paintButtons(){pigmentButtons.forEach((b,i)=>b.classList.toggle('chosen',i===pigment))}
paintButtons();
function apply(){lab.world.flowerColours(BEDS,draft)}
function paint(i){history.push(draft.slice());selected=i;const c=new THREE.Color(draft[i]||palette[pigment]);if(draft[i])c.lerp(new THREE.Color(palette[pigment]),.45);draft[i]='#'+c.getHexString();apply();info.textContent='花簇 '+(i+1)+' 已上色，可继续叠色或撤销。'}
for(let i=0;i<3;i++)button(bottom,'给花簇 '+(i+1)+' 上色',()=>paint(i));
button(bottom,'撤销',()=>{if(!history.length){info.textContent='没有可以撤销的步骤。';return}draft.splice(0,3,...history.pop());apply();info.textContent='已撤销上一步'});
button(bottom,'清除配色',()=>{history.push(draft.slice());draft.fill(null);apply();info.textContent='已恢复原来的花色，保存后生效。'});
button(bottom,'保存配色',()=>{state.games.garden=draft.slice();save();close();toast('这片花园，留下了你的颜色。')});
button(bottom,'放弃本次修改',()=>{lab.world.flowerColours(BEDS,initial);close()});
const originalClose=overlay.querySelector('.mg-top button');originalClose.onclick=()=>{lab.world.flowerColours(BEDS,initial);close()};
worldGroup=new THREE.Group();lab.scene.add(worldGroup);
BEDS.forEach(([x,z,r],i)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.025,5,70),new THREE.MeshBasicMaterial({color:0xcab487,transparent:true,opacity:.5}));ring.rotation.x=-Math.PI/2;ring.position.set(x,lab.ground(x,z)+.06,z);worldGroup.add(ring)});
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),-gy),point=new THREE.Vector3();
const click=e=>{if(e.target.closest('button'))return;ndc.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);ray.setFromCamera(ndc,lab.camera);if(!ray.ray.intersectPlane(plane,point))return;let best=-1,dist=Infinity;BEDS.forEach(([x,z,r],i)=>{let d=Math.hypot(point.x-x,point.z-z);if(d<r*1.4&&d<dist){dist=d;best=i}});if(best>=0)paint(best)};
overlay.style.pointerEvents='auto';overlay.addEventListener('click',click);
}
let pressed=new Set();const keyDown=e=>{if(active==='petals'&&['ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();pressed.add(e.code)}},keyUp=e=>pressed.delete(e.code);addEventListener('keydown',keyDown);addEventListener('keyup',keyUp);
function update(){
const now=performance.now(),dt=Math.min(.05,(now-frame)/1000);frame=now;if(active&&lab.follow.free){lab.camera.position.copy(lab.follow.free.position);lab.camera.lookAt(lab.follow.free.target);lab.camera.updateMatrixWorld(true)}if(active!=='petals'||wasHidden)return;
elapsed+=dt;if(pressed.has('ArrowLeft'))mx=Math.max(-3.6,mx-dt*5);if(pressed.has('ArrowRight'))mx=Math.min(3.6,mx+dt*5);leaf.position.x+=(mx-leaf.position.x)*Math.min(1,dt*12);
leaf.rotation.z=Math.sin(elapsed*2)*.03;spawn-=dt;
if(spawn<=0){spawn=.48+Math.random()*.28;const golden=Math.random()<.18,col=golden?C[3]:C[Math.floor(Math.random()*3)],m=petal(col),p={m,x:(Math.random()*6.8-3.4),y:5.8,v:.65+Math.random()*.45,phase:Math.random()*6.28,golden,col};m.position.set(p.x,p.y,0);worldGroup.add(m);pile.push(p)}
for(let i=pile.length-1;i>=0;i--){const p=pile[i];p.y-=dt*p.v;p.m.position.set(p.x+Math.sin(elapsed*(p.golden?2:1)+p.phase)*(p.golden?.65:.22),p.y,0);p.m.rotation.z=Math.sin(elapsed+p.phase)*.7;
let hit=p.y<1.4&&p.y>1&&Math.abs(p.m.position.x-leaf.position.x)<.8;
if(hit||p.y<.3){if(hit){score+=p.golden?3:1;caught.push(p.col)}worldGroup.remove(p.m);p.m.geometry.dispose();p.m.material.dispose();pile.splice(i,1)}}
api.petalsStats?.();if(elapsed>=30)endPetals()
}
const api={startPetals,startGarden,update,get active(){return active},close};
return api;
}
