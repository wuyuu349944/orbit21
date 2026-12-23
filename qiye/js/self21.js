import {CONTENT} from './birthday-content.js';
import {collectSoul,SOULS} from './world/atmosphere.js';
import {resetProgress} from './core/save.js';
import {toggleConsole} from './ui/console.js';
import {AU} from './core/audio.js';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}},found=read('qiye21-selves',{}),memo=read('qiye21-memento',{});
let dialog=null,last=-1,cool=0,target=null,route=null;
const api=()=>window.HOLLOWMOOR;
const css=document.createElement('style');css.textContent=`
body.self-open #console,body.self-open #menu,body.self-open .qbar{visibility:hidden!important}
.selfveil{position:fixed;inset:0;z-index:7000;display:grid;place-items:center;background:#080b1840;backdrop-filter:blur(7px)}
.selfcard{box-sizing:border-box;width:min(440px,88vw);padding:36px 32px;background:linear-gradient(150deg,#29243a55,#11152644);border:1px solid #e7d6b640;border-radius:8px;color:#e8e0d2;box-shadow:0 30px 100px #0003;font:15px/1.9 system-ui;text-align:center}
.selfcard .ornament{color:#d7bd87;font-size:25px}.selfcard .num{color:#aa9c83;font-size:10px;letter-spacing:4px;margin:9px}.selfcard h2{font:400 25px/1.5 Georgia,'Songti SC','SimSun',serif;letter-spacing:3px;color:#e4ce9f;margin:14px 0 22px}.selfcard p{font-size:14px;color:#d0c9bf;margin-bottom:26px}.selfcard button{display:block;width:100%;border:1px solid #dfd0ad38;background:transparent;color:#d5c6a6;font:14px system-ui;padding:12px;margin-top:10px;border-radius:3px;cursor:pointer;transition:.25s}.selfcard button:hover{background:#e7d3ac12;border-color:#e8c98e88}.selfcard .dismiss{font-size:12px;border:0;color:#b7b1a7}.selfcard input{box-sizing:border-box;width:100%;padding:12px;background:#ffffff09;border:1px solid #dfd0ad44;color:#eee;font:14px system-ui}.route-note{position:fixed;top:15%;left:50%;transform:translateX(-50%);color:#ddcaa1;background:#11182770;padding:9px 18px;border-radius:20px;z-index:1900;font:13px system-ui;pointer-events:none}
`;document.head.append(css);
const notice=document.createElement('div');notice.className='route-note';notice.hidden=true;document.body.append(notice);
function close(){document.querySelector('#menu')?.classList.add('hidden');dialog?.remove();dialog=null;document.body.classList.remove('self-open');if(api())api().S.menu=false;cool=Date.now()+6000;try{const r=document.querySelector('#c')?.requestPointerLock();r?.catch?.(()=>{})}catch{}}
function show(title,body,choices,number=''){if(dialog)return;window.qiyeInteractionOpen=true;document.querySelector('#menu')?.classList.add('hidden');const a=api();if(a){a.S.menu=true;Object.keys(a.keys).forEach(k=>a.keys[k]=false)}document.body.classList.add('self-open');document.exitPointerLock?.();try{toggleConsole(false)}catch{}
dialog=document.createElement('div');dialog.className='selfveil';const card=document.createElement('div');card.className='selfcard';
card.innerHTML='<div class="ornament">✧</div><div class="num"></div><h2></h2><p></p>';card.querySelector('.num').textContent=number;card.querySelector('h2').textContent=title;card.querySelector('p').textContent=body;
for(const [label,fn]of choices){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{close();fn?.()};card.append(b)}
const x=document.createElement('button');x.textContent='先收起，稍后再来';x.className='dismiss';x.onclick=close;card.append(x);dialog.append(card);for(const ev of ['mousedown','click','keydown'])dialog.addEventListener(ev,e=>e.stopPropagation());document.body.append(dialog)}
function toast(t){notice.textContent=t;notice.hidden=false;setTimeout(()=>{if(!target)notice.hidden=true},3500)}
function guide(x,z,label){target={x,z,label};toast('沿金色光点前往 · '+label)}
function saveMemo(){localStorage.setItem('qiye21-memento',JSON.stringify(memo))}
function action(k){
 const a=api();if(!a)return;
 const destinations={path:[16,73,'摊位后的小路'],main:[0,44,'中央广场'],lake:[40,-25,'湖边步道'],new:[22,31,'旋转木马'],game:[-15,60,'投掷游戏'],gameview:[-15,60,'投掷游戏入口'],ride:[-24,4,'摩天轮'],rideview:[-20,12,'摩天轮观景处'],carousel:[22,31,'旋转木马'],hint:[48,-45,'迷宫中心方向']};
 if(destinations[k]){guide(...destinations[k]);return}
 if(k==='quiet'){memo.sound=a.S.muted;AU.master?.gain?.setValueAtTime(0,AU.ctx?.currentTime||0);toast('这一段路，安静地走走。音乐可在控制台恢复。');return}
 if(k==='music'){if(AU.master)AU.master.gain.value=.35;toast('音乐已轻轻响起。');return}
 if(['gold','mint','pink'].includes(k)){memo.sweet=k;saveMemo();toast('已在纪念票里留下这颗糖的颜色');return}
 if(k==='wish'){setTimeout(()=>{show('写给未来的一点期待','写一件你盼着的小事，也可以留空。',[['保存期待',()=>{memo.wish=window.qiyeWish||'';saveMemo();toast('期待已经放进入场券')}]]);const input=document.createElement('input');input.maxLength=120;input.placeholder='例如，去看一次海';input.value=memo.wish||'';input.oninput=()=>window.qiyeWish=input.value;dialog?.querySelector('p').after(input)},0);return}
 if(k==='choose'){setTimeout(()=>show('今晚最想带走的一刻','它会成为你的入场券纪念标题。',Object.keys(found).map(i=>[CONTENT.selves[i]?.name||'此刻',()=>{memo.title=CONTENT.selves[i]?.name;saveMemo();toast('纪念标题已保存')}])) ,0);return}
 if(k==='now'){memo.title='刚刚出发的这一刻';saveMemo();return}
 if(k==='photo'){a.capture();return}
 if(k==='firework'){a.fireworksShow(8);toast('21 岁，值得庆祝。');return}
 if(k==='leave'){location.href='journey.html';return}
 if(k==='cancel'){target=null;notice.hidden=true;return}
 if(k==='note'){memo.note='有些差一点，也成了故事的一部分。';saveMemo();toast('便笺已收好');return}
 if(['rest','view'].includes(k)){setTimeout(()=>show(k==='rest'?'在这里歇一会儿':'把这一刻留给自己','没有倒计时。看看灯火，准备好了就继续走。',[['继续出发']]),0);return}
 toast('已收好这一面的自己')
}
window.addEventListener('qiye-near-self',e=>{
 const i=e.detail;if(dialog||Date.now()<cool||found[i])return;
 const item=CONTENT.selves[i];if(!item)return;
 show(item.name,item.body,item.choices.map(c=>[c.label,()=>{
 found[i]=c.label;localStorage.setItem('qiye21-selves',JSON.stringify(found));const s=SOULS[i];if(s&&!s.got)collectSoul(s);window.dispatchEvent(new Event('qiye-progress'));action(c.action);
 }]),String(i+1).padStart(2,'0')+' / 21')
});
window.addEventListener('qiye-reset',()=>show('重新开始这场夜游？','将清除绮夜的自我拼图、入口碎片、糖果、设施完成记录和最高分。编辑的话术、画质和音量设置，以及其他星域进度会保留。',[['暂时不用'],['重新探索',()=>resetProgress()]]));
setInterval(()=>{
const a=api();if(!a?.scene)return;
if(!route){const T=a.THREE;route=new T.Group();for(let i=0;i<12;i++){let dot=new T.Mesh(new T.SphereGeometry(.045,6,4),new T.MeshBasicMaterial({color:0xe7ce92}));route.add(dot)}a.scene.add(route)}
route.visible=!!target;if(!target)return;const p=a.player.pos,dx=target.x-p.x,dz=target.z-p.z,d=Math.hypot(dx,dz);
if(d<3){toast('你到了 · '+target.label);target=null;return}
route.children.forEach((dot,i)=>{let t=Math.min(d,2+i*.65);dot.position.set(p.x+dx/d*t,.3+Math.sin(Date.now()/450+i)*.07,p.z+dz/d*t)});
notice.textContent=target.label+' · '+Math.round(d)+' 米';notice.hidden=false;
},160);
