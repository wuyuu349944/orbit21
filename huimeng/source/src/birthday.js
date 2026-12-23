import * as THREE from 'three';
import {createGames} from './games.js';
import {createMusic} from './music.js';
export function initBirthday(lab) {
const key='birthday.huimeng.v1',read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}};
let state=read(key,{path:[],nodes:{},finished:false}),progress=read('birthday.progress',{}),paused=true,panel=null,near=null,lastSample=null,resetting=false;
const copy=window.HUIMENG_COPY;
const style=document.createElement('style');style.textContent=`
#hint{display:none}.hmbar{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:50}.hm-button{border:1px solid #9e7b5f55;border-radius:24px;padding:10px 19px;background:#faf5eaaa;backdrop-filter:blur(12px);font:14px system-ui;color:#6c5d69;cursor:pointer;text-decoration:none}.hm-button:hover{background:#fff9ed}.hmveil{position:fixed;inset:0;z-index:100;display:grid;place-items:center;backdrop-filter:blur(6px);background:#e5d8c140}.hmpaper{width:min(500px,84vw);box-sizing:border-box;padding:38px 34px;border:1px solid #a38b6a55;background:#fffaf0dc;color:#675666;border-radius:6px;text-align:center;box-shadow:0 25px 90px #51445b1c}.hmpaper h1{font:400 30px Georgia,'Songti SC',serif;letter-spacing:5px}.hmpaper p{white-space:pre-line;font:15px/2 system-ui}.hmpaper button{margin:6px}.hmpaper textarea{box-sizing:border-box;width:100%;height:100px;border:1px solid #a38b6a55;border-radius:6px;background:#ffffff70;padding:12px;font:15px system-ui;color:#675666}.hm-toast{position:fixed;top:10%;left:50%;transform:translateX(-50%);padding:12px 24px;background:#fff8e8c9;border-radius:4px;color:#68516a;font:14px system-ui;z-index:150}.hm-near{position:fixed;left:50%;top:68%;transform:translateX(-50%);z-index:60}.hm-note{font-size:12px!important;color:#9c8897}.hmkicker{font-size:10px;letter-spacing:5px;color:#9b8270}@media(max-width:600px){.hmbar{gap:3px;width:96%;justify-content:center}.hm-button{font-size:12px;padding:9px 12px}}
`;document.head.append(style);
function save(){if(resetting)return;localStorage.setItem(key,JSON.stringify(state))}
function resume(){music?.start();panel?.remove();panel=null;paused=false;lab.input.keys.clear();lab.input.pressed.clear();lab.input.lockable=true}
function dialog(title,text,options,field){if(panel)panel.remove();paused=true;lab.input.lockable=false;lab.input.keys.clear();lab.input.pressed.clear();document.exitPointerLock?.();
panel=document.createElement('div');panel.className='hmveil';const card=document.createElement('section');card.className='hmpaper';card.innerHTML='<div class="hmkicker">WATERCOLOUR · XXI</div><h1></h1><p></p>';card.querySelector('h1').textContent=title;card.querySelector('p').textContent=text;
let input;if(field){input=document.createElement('textarea');input.placeholder=field.placeholder||'写一句话，也可以留空';input.maxLength=180;input.value=field.value||'';card.append(input)}
for(const [label,fn]of options){const b=document.createElement('button');b.className='hm-button';b.textContent=label;b.onclick=()=>{const value=input?.value.trim()||'';resume();fn?.(value)};card.append(b)}
panel.append(card);for(const type of ['mousedown','keydown','click'])panel.addEventListener(type,e=>e.stopPropagation());document.body.append(panel)}
const toastEl=document.createElement('div');toastEl.className='hm-toast';toastEl.hidden=true;document.body.append(toastEl);let tt;
function toast(t){toastEl.textContent=t;toastEl.hidden=false;clearTimeout(tt);tt=setTimeout(()=>toastEl.hidden=true,3600)}
const bar=document.createElement('nav');bar.className='hmbar';document.body.append(bar);
function btn(label,fn){const b=document.createElement('button');b.className='hm-button';b.textContent=label;b.onclick=fn;bar.append(b);return b}
btn('旅途便笺',()=>dialog('走过的颜色',[state.expect&&('想给自己多一点 · '+state.expect),state.future&&('写给未来 · '+state.future),state.finished?'花树已经盛开':'这条路，还可以慢慢走。',state.games?.best!=null&&('接花瓣最佳 · '+state.games.best+' 分')].filter(Boolean).join('\n'),[['继续漫步']]));
btn('返回星海',()=>location.href='journey.html');
btn('编辑话术',()=>location.href='editor.html');
btn('重新探索',()=>dialog('重新走一遍？','将清除绘梦的染色、剧情记录、愿望、小游戏记录、花园配色和入口碎片。其他星域进度与编辑话术保留。',[['取消'],['重新探索',()=>{resetting=true;localStorage.removeItem(key);const p=read('birthday.progress',{});delete p.huimeng;localStorage.setItem('birthday.progress',JSON.stringify(p));const f=read('birthday.future',{});delete f.huimeng;localStorage.setItem('birthday.future',JSON.stringify(f));location.href=location.pathname}]]));
const games=createGames(lab,{state,save,toast,pause(){paused=true;lab.input.lockable=false;lab.input.keys.clear();lab.input.pressed.clear()},resume});
const music=createMusic({duck:()=>games.active?.6:panel?.75:1,notify:toast});
const musicButton=btn('♪',()=>{
 dialog('音乐','Childhood · 钢琴与弦乐',[['继续漫步']]);
 const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;justify-content:center;gap:14px;margin:20px 0';
 const mute=document.createElement('button');mute.className='hm-button';mute.textContent=music.muted?'开启音乐':'静音';mute.onclick=()=>{music.toggle();mute.textContent=music.muted?'开启音乐':'静音'};
 const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='1';slider.step='.01';slider.value=String(music.volume);slider.setAttribute('aria-label','背景音乐音量');slider.style.accentColor='#a391b0';slider.oninput=()=>music.setVolume(slider.value);
 row.append(mute,slider);panel.querySelector('p').after(row);
 const credit=document.createElement('a');credit.href='music.html';credit.target='_blank';credit.rel='noopener';credit.textContent='音乐信息';credit.style.cssText='display:block;margin-top:18px;font:11px system-ui;color:#958096';panel.querySelector('.hmpaper').append(credit);
});
musicButton.title='背景音乐';musicButton.setAttribute('aria-label','背景音乐');

function node(i){if(i===0){dialog(copy.pathTitle,copy.pathBody,[
...copy.expectations.map(v=>[v,()=>{state.expect=v;state.nodes[0]=true;save();toast('已收好这份期待')}]),
['自己写一句',()=>dialog('想给自己多一点什么？','留一句话给 21 岁的自己。',[['收好',v=>{state.expect=v;state.nodes[0]=true;save()}],['暂时不写']],{value:state.expect})],
['先走走']]);}
if(i===1){dialog(copy.streamTitle,copy.streamBody,[['让它随水流走',v=>{state.nodes[1]=true;save();release(v)}],['直接过溪',()=>{state.nodes[1]=true;save()}]],{placeholder:'这段文字只用于当下动画，不会保存'});}
if(i===2){dialog(copy.treeTitle,copy.treeBody,[
['收好这句话',v=>{state.future=v;state.nodes[2]=true;save();const f=read('birthday.future',{});f.huimeng=v;localStorage.setItem('birthday.future',JSON.stringify(f));toast('已为生日终章收好这句话')}],
[copy.futurePreset,()=>{state.future=copy.futurePreset;state.nodes[2]=true;save();const f=read('birthday.future',{});f.huimeng=state.future;localStorage.setItem('birthday.future',JSON.stringify(f))}],
['以后再写']],{value:state.future});}}
function release(text){if(!text){toast('水流缓缓向前。');return}const e=document.createElement('div');e.className='hm-toast';e.textContent=text;document.body.append(e);e.animate([{opacity:1,transform:'translate(-50%,0)'},{opacity:0,transform:'translate(15%,-35px)',filter:'blur(12px)'}],{duration:3200,fill:'forwards'}).onfinish=()=>{e.textContent='';e.remove()}}
const pts=[[4,13],[-.9,6.8],[9,-23]];
const items=pts.map(([x,z],i)=>{const g=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(.24,.014,6,32),new THREE.MeshBasicMaterial({color:[0xc195a6,0x8aabbd,0xb99d61][i]}));ring.rotation.x=.3;g.add(ring);g.position.set(x,lab.ground(x,z)+1.4,z);lab.scene.add(g);return g});
const shape=new THREE.Shape();shape.moveTo(-.5,-.3);shape.lineTo(.3,-.45);shape.lineTo(.55,.2);shape.lineTo(-.1,.55);shape.lineTo(-.5,.1);shape.closePath();
const fragment=new THREE.Group();fragment.add(new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshBasicMaterial({color:0x957eb4,transparent:true,opacity:.55,side:THREE.DoubleSide})));
const edge=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(shape.getPoints(20)),new THREE.LineBasicMaterial({color:0xc19968}));fragment.add(edge);fragment.position.set(2.3,lab.ground(2.3,10.5)+1.7,10.5);lab.scene.add(fragment);
addEventListener('keydown',e=>{if(e.code==='KeyE'&&!paused&&near!==null){e.preventDefault();approach.click()}});

const gameSigns=[[11.4,-25.5,0xe8b7c9],[4,-13,0xb4bfd6]].map(([x,z,c],i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.32,.018,6,40),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,lab.ground(x,z)+1.5,z);lab.scene.add(m);return m});

const approach=document.createElement('button');approach.className='hm-button hm-near';approach.hidden=true;approach.onclick=()=>{if(near==='fragment'){progress.huimeng=true;localStorage.setItem('birthday.progress',JSON.stringify(progress));dialog('绘梦碎片 · 已收好',copy.fragmentBody,[['继续旅程',()=>location.href='journey.html'],['再走一会儿']]);}else if(near==='petals')games.startPetals();else if(near==='garden')games.startGarden();else if(typeof near==='number')node(near)};document.body.append(approach);
for(const [x,z]of state.path||[])lab.world.paint.touch(x,z,lab.world.now-45);lab.world.paint.sync();
if(state.finished)lab.world.paintAll();
if(state.position){lab.teleport(state.position[0],state.position[1],state.position[0],state.position[1]-1)}
dialog(copy.title,copy.intro+'\n\nWASD 行走 · Shift 奔跑 · 空格跳跃\n点击画面后移动鼠标看四周 · Esc 释放鼠标',[['开始漫步',()=>{state.started=true;save()}]]);
let autosave=0,endingShown=state.finished;
function update(dt){
games.update();
gameSigns.forEach(g=>g.rotation.y+=.003);
fragment.visible=!progress.huimeng;fragment.rotation.y=Math.sin(performance.now()/1800)*.18;
items.forEach((g,i)=>{g.rotation.y+=dt*.3;g.visible=!state.nodes[i]});
if(paused){approach.hidden=true;return}
const pos=lab.player.feet;near=null;
if(!progress.huimeng&&Math.hypot(pos.x-2.3,pos.z-10.5)<3.5)near='fragment';
else for(let i=0;i<pts.length;i++)if(!state.nodes[i]&&Math.hypot(pos.x-pts[i][0],pos.z-pts[i][1])<3.2)near=i;
if(near===null&&Math.hypot(pos.x-11.4,pos.z+26.2)<6)near='petals';
if(near===null&&Math.hypot(pos.x-4,pos.z+13)<5)near='garden';
approach.hidden=near===null;approach.textContent=near==='fragment'?'绘梦 · 星域碎片　E 或点击收下':near==='petals'?'E 或点击 · 接住飘落的花瓣':near==='garden'?'E 或点击 · 给花园调色':'E 或点击打开林间便笺';
if(!lastSample||Math.hypot(pos.x-lastSample[0],pos.z-lastSample[1])>1.0){lastSample=[+pos.x.toFixed(2),+pos.z.toFixed(2)];state.path.push(lastSample);if(state.path.length>3500)state.path.splice(0,2)}
state.position=[pos.x,pos.z];autosave+=dt;if(autosave>4){autosave=0;save()}
if(!endingShown&&!games.active&&Math.hypot(pos.x-11.4,pos.z+26.2)<6.5){endingShown=true;state.finished=true;save();setTimeout(()=>{if(games.active||panel){endingShown=false;return}dialog(copy.endTitle,copy.endBody,[['写给未来的自己',()=>node(2)],['继续欣赏'],['返回星海',()=>location.href='journey.html']])},2500)}
}
addEventListener('pagehide',save);
btn('保存画面',()=>{toastEl.hidden=true;requestAnimationFrame(()=>{lab.post.render(lab.scene,lab.camera);lab.renderer.domElement.toBlob(b=>{if(!b){toast('未能保存画面');return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='绘梦-我的颜色.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)})})});
return{get paused(){return paused},update};
}
