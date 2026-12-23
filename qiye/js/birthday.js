import {CONTENT} from './birthday-content.js';
const style=document.createElement('style');style.textContent=`
.qbar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:2000;display:flex;gap:9px}.qbtn{border:1px solid #ffe5ae88;background:#191629c9;color:#ffe7b5;border-radius:24px;padding:12px 18px;cursor:pointer;font:15px system-ui;backdrop-filter:blur(12px)}.qmodal{position:fixed;inset:0;z-index:5000;background:#080716bb;display:grid;place-items:center}.qcard{width:min(470px,85vw);padding:32px;border:1px solid #ffe5ae66;border-radius:24px;color:#ffe7b5;background:#211b32;font:17px/1.9 system-ui;text-align:center}.qcard button{margin:7px}
`;document.head.append(style);
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}};
let found=read('qiye21-selves',{}),fragment=read('birthday.progress',{}),modal=null;
function panel(title,body,buttons){window.qiyeInteractionOpen=true;document.querySelector('#menu')?.classList.add('hidden');if(modal)modal.remove();document.exitPointerLock?.();let api=window.HOLLOWMOOR;if(api){Object.keys(api.keys).forEach(k=>api.keys[k]=false)}modal=document.createElement('div');modal.className='qmodal';let c=document.createElement('div');c.className='qcard';let h=document.createElement('h2'),b=document.createElement('p');h.textContent=title;b.textContent=body;c.append(h,b);for(let[label,fn]of buttons){let x=document.createElement('button');x.className='qbtn';x.textContent=label;x.onclick=e=>{e.stopPropagation();modal.remove();modal=null;document.querySelector('#menu')?.classList.add('hidden');if(api)api.S.menu=false;fn?.();if(!modal){try{document.querySelector('#c')?.requestPointerLock()?.catch?.(()=>{})}catch{}}};c.append(x)}modal.append(c);modal.addEventListener('mousedown',e=>e.stopPropagation());modal.addEventListener('click',e=>e.stopPropagation());document.body.append(modal)}
const returnToStars=()=>{location.href='journey.html'};
function take(){if(!near||fragment.qiye)return;orbitJournal.collect();fragment.qiye=true;near=false;refresh()}
const bar=document.createElement('div');bar.className='qbar';
const frag=document.createElement('button'),journal=document.createElement('button'),back=document.createElement('button'),edit=document.createElement('button');
for(let e of [journal,back]){e.className='qbtn';bar.append(e)}
journal.textContent='自我图鉴';back.textContent='返回星海';edit.textContent='编辑话术';
frag.onclick=take;back.onclick=returnToStars;edit.onclick=()=>location.href='editor.html';
journal.onclick=()=>window.dispatchEvent(new Event('qiye-ticket'));
const oldJournal=()=>panel('寻找 21 个自我',CONTENT.selves.map((x,i)=>(found[i]?'✦ ':'◇ ')+x.name).join(' · '),[['继续探索']]);
window.addEventListener('qiye-progress',()=>{found=read('qiye21-selves',{});refresh()});
function refresh(){frag.textContent=fragment.qiye?'✦ 绮夜碎片已收好':'✦ 领取入口碎片';journal.textContent='自我图鉴 '+Object.keys(found).length+'/21'}
refresh();document.body.append(bar);
let marker,stars,near=false,hover=false;
const prompt=document.createElement('button');prompt.className='qbtn';prompt.style.cssText='position:fixed;left:50%;top:62%;transform:translateX(-50%);z-index:2100;display:none';prompt.textContent='绮夜 · 星域碎片　✧ 点击收下';prompt.onclick=take;document.body.append(prompt);
function worldClick(e){if(window.qiyeInteractionOpen||!near||fragment.qiye||modal||e.target.closest('button,a,.qmodal,#orbitBook'))return;e.preventDefault();e.stopImmediatePropagation();take()}
document.addEventListener('mousedown',worldClick,true);

setInterval(()=>{
const api=window.HOLLOWMOOR;if(!api?.scene||!api.SOULS?.length)return;
bar.style.display=api.S.mode==='title'?'none':'flex';
if(!marker){
 const T=api.THREE;marker=new T.Group();
 marker.position.set(2.6,2.1,61);api.scene.add(marker);
}
near=!fragment.qiye&&api.S.mode==='roam'&&api.player.pos.distanceTo(marker.position)<5;
prompt.style.display='none';
},120);
function trackGem(){
 const a=window.HOLLOWMOOR;
 if(marker&&a)orbitJournal.place(marker,a.camera,!fragment.qiye&&a.S.mode==='roam'&&!a.S.menu&&a.player.pos.distanceTo(marker.position)<40, take,near);
 requestAnimationFrame(trackGem)
}
trackGem()
