(()=>{
const id=document.currentScript.dataset.world, keys=['echo','qiye','huimeng'], names=['回声','绮夜','绘梦'],titles=['听见自己','遇见自己','描绘自己'],texts=['愿你在人声鼎沸的世界里，依然听得见自己的声音。','勇敢的、犹豫的、贪玩的、安静的。每一个你，都值得被喜欢。','往后的日子还有大片留白，你可以慢慢挑选喜欢的颜色。']
document.documentElement.dataset.orbit=id
const skin=document.createElement('link')
skin.rel='stylesheet';skin.href=new URL('orbit-theme.css',document.currentScript.src).href;document.head.append(skin)
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}}, key='birthday.progress',count=()=>keys.filter(k=>get(key)[k]).length
const host=document.createElement('div');host.id='orbitBook';document.body.append(host)
const ui=host.attachShadow({mode:'open'})
ui.innerHTML=`<style>
*{box-sizing:border-box}button{font:inherit;cursor:pointer;background:#100f2077;border:1px solid #eedba966;border-radius:40px;color:#ffe6b1;padding:11px 20px;letter-spacing:.12em;backdrop-filter:blur(12px)}button:hover{border-color:#ffedc2;background:#51463070}
:host{font:15px Georgia,STSong,SimSun,serif;color:#ffedc8;pointer-events:auto}
#entry,#token{position:fixed;z-index:8500;font-size:13px}#entry{right:3%;top:12px;padding:8px 15px}
#token{transform:translate(-50%,-50%);background:none;padding:10px;border:0;backdrop-filter:none;text-shadow:0 1px 4px #000,0 0 6px #000}
i{display:block;filter:drop-shadow(0 0 12px #81adff);width:38px;height:62px;margin:0 auto 12px}
i:before{display:block;content:'';width:100%;height:100%;background:conic-gradient(from 22deg,#fff5c3,#90bcff,#fff,#91caff,#ffe5ae,#9bbde7,#fff);clip-path:polygon(55% 0,98% 35%,43% 100%,0 46%);animation:float 3s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-7px) rotateY(42deg)}}
dialog{border:0;background:none;color:#ffedc8;font:16px Georgia,STSong,SimSun,serif;text-align:center;max-width:96vw;width:780px;max-height:92vh;letter-spacing:.1em;padding:26px 10px;scrollbar-width:thin}
dialog::backdrop{background:#050818c9;backdrop-filter:blur(9px)}
h2{font-weight:400;letter-spacing:.25em;font-size:32px;margin:10px}small{font:11px Georgia,serif;letter-spacing:.27em;color:#dabe8c}
main{display:flex;margin:38px 0 16px;justify-content:center}
main button{width:32%;background:transparent;border:none;border-radius:0;line-height:2;padding:10px;transition:.4s}
main button:hover{background:transparent;transform:translateY(-7px)}
main i{width:52px;height:85px}main button.dim i{filter:grayscale(1);opacity:.26}main button.dim{color:#bbb8ba}
span{font-size:13px;opacity:.78}p{line-height:1.8;min-height:2em}summary{cursor:pointer;padding:15px}details{border-top:1px solid #ffe9b636;margin:24px auto;width:90%}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:18px;font-size:14px;line-height:2}
.dim{color:#a29fac}#flight{position:fixed;z-index:100000;pointer-events:none;left:50%;top:46%}

:host,dialog{font-family:Georgia,'Songti SC',STSong,SimSun,'Noto Serif CJK SC',serif}
#entry,dialog>button{background:linear-gradient(110deg,#152445a6,#0a112575);border-color:#edce956b;transition:.3s}
#entry:hover,dialog>button:hover{color:#132143;background:#f8e8c1}
dialog::backdrop{background:radial-gradient(ellipse at 50% 36%,#11244aba,#05091aeb 75%);backdrop-filter:blur(8px)}
dialog small{display:inline-flex;gap:15px;align-items:center}
dialog small:before,dialog small:after{content:'';width:clamp(12px,5vw,65px);height:1px;background:linear-gradient(90deg,transparent,#efc983)}
dialog small:after{transform:scaleX(-1)}
main button{backdrop-filter:none;color:#ffefce}
main button:not(.dim){background:radial-gradient(ellipse closest-side,#619ef424,transparent)}
main button:nth-child(2) i{filter:drop-shadow(0 0 16px #4ed8ce) hue-rotate(-30deg)}
main button:nth-child(3) i{filter:drop-shadow(0 0 14px #df90df) hue-rotate(64deg)}
main button.dim i{filter:grayscale(1)}
section div{padding:8px 0;border-top:1px solid #a8caff1f}
span,p{color:#d7e3fb}
@media(max-width:530px){dialog{font-size:14px}main button{padding:4px}main i{width:35px;height:56px}dialog small{letter-spacing:.15em}h2{font-size:25px}section{grid-template-columns:1fr 1fr;font-size:13px}}
.fresh{position:relative}
.fresh:after{content:'';position:absolute;right:11%;top:6px;background:#ffdc82;width:6px;height:6px;box-shadow:0 0 11px 2px #ffc84b91;border-radius:100%}
#entry.fresh:after{right:1px;top:2px}
.gallery{width:min(950px,94vw);height:min(800px,91dvh);padding:20px clamp(10px,3vw,40px);overflow:hidden;border:1px solid #dfc58d4d;border-radius:24px;background:radial-gradient(ellipse at 50% -10%,#244a7459,transparent 63%),linear-gradient(155deg,#0d1831e6,#060a18eb);box-shadow:0 16px 80px #01031077}
.gallery[open]{display:flex;flex-direction:column}
.mast small{font-size:10px}.mast h2{font-size:clamp(20px,3.4vh,30px);margin:7px 0}
#dismiss{position:absolute;right:18px;top:15px;font:24px Georgia;width:39px;height:39px;padding:0;border:0;background:transparent;z-index:3}
.gallery main{margin:3px 0 13px;gap:3vw}
.gallery main button{width:auto;padding:0;font-size:14px;display:flex;gap:12px;align-items:center}
.gallery main i{width:15px;height:24px;margin:0}
.filters{border-block:1px solid #c7deff20;display:flex;justify-content:center;gap:2%;padding:7px 0}
.filters button,.return{padding:8px 12px;border:none;letter-spacing:.1em;background:none;backdrop-filter:none;color:#bacbe0;font-size:14px}
.filters button[aria-pressed=true]{color:#ffebbc;background:#5377a334;box-shadow:inset 0 0 0 1px #afc9f340}
#score{font-size:12px;letter-spacing:.13em;line-height:3;color:#d5b683}
#wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(144px,1fr));gap:14px 9px;overflow:auto;min-height:0;scrollbar-width:thin;scrollbar-color:#d4c5a658 transparent;align-content:start;padding:4px}
#wall button{font-size:14px;border:0;border-radius:12px;background:radial-gradient(ellipse at 50% 28%,#83baff12,transparent 68%);padding:11px 3px;backdrop-filter:none;line-height:1.6;transition:.32s}
#wall strong,#wall span{display:block;font-weight:400;letter-spacing:.04em}
#wall span{font-size:11px}
#wall button:enabled:hover{transform:translateY(-4px);background-color:#93c4ff11}
#wall button:disabled{cursor:default;background:none;color:#99a8be}
.medal{position:relative;display:block;width:64px;aspect-ratio:1;height:auto;margin:0 auto 11px;border-radius:50%;color:var(--tone);background:linear-gradient(132deg,#fff9e9 5%,var(--tone) 20%,#45465f 36%,#f7e7ca 52%,var(--tone) 69%,#525573 87%,#e8e9fc);padding:3px;box-shadow:0 3px 0 #4d516a,0 7px 18px #0007,0 0 20px color-mix(in srgb,var(--tone) 20%,transparent);animation:tilt 6s ease-in-out infinite alternate}
.medal:before{content:none}
.medal svg{display:block;border:1px solid var(--tone);border-radius:50%;background:radial-gradient(circle at 34% 20%,#40547d,#111833 60%,#030714);box-shadow:inset 0 0 0 2px #0a1433,inset 0 0 0 3px #ffe3c34a;width:100%;height:100%;transform:none}
.medal path{filter:drop-shadow(0 1px 1px #000) drop-shadow(0 0 3px currentColor)}
.dim .medal{filter:grayscale(1);opacity:.39;animation:none}
#detail{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,#1f3558fa,#06091afa 72%);backdrop-filter:blur(15px);z-index:2;overflow:auto;padding:8% 6%}
#detail:not([hidden]){display:flex;flex-direction:column;align-items:center;justify-content:center}
#detail .medal{width:clamp(84px,20vh,180px);margin:15px auto 34px}
#detail .return{position:absolute;left:10px;top:14px}
#detail h2{font-size:clamp(18px,3.5vw,34px);margin-top:18px}
#detail p{min-height:auto}#detail span{line-height:2.2}
.notice{position:fixed;right:3%;top:clamp(63px,11vh,115px);z-index:2147483646;pointer-events:none;display:flex;gap:14px;align-items:center;color:#daf0ff;border:1px solid #b3d4ff77;width:min(354px,94vw);background:linear-gradient(112deg,#1f3456de,#091022ea 80%);backdrop-filter:blur(12px);padding:14px 16px;border-radius:17px;box-shadow:0 5px 36px #01041777;animation:notify 4s both}
.notice .medal{width:60px;flex:none;margin:0}
.notice.rare1,.notice.rare2{border-color:#ffdb9299;color:#ffe7ac}
.notice.rare2{box-shadow:0 0 70px #ffd17680,inset 0 0 30px #ffe8b132}
.notice small{color:inherit;font-size:11px;letter-spacing:.17em}
.notice strong{display:block;letter-spacing:.11em;font-size:18px;font-weight:400;margin:4px 0}
.notice span{font-size:12px;line-height:1.55;opacity:.95}
.notice b{position:absolute;left:46px;top:50%;width:2px;height:2px;box-shadow:0 0 4px currentColor;background:currentColor}
@keyframes notify{0%{opacity:0;transform:translate(75px,-27px);clip-path:inset(0 78% 0 0 round 28px)}10%{opacity:1;transform:translate(0);clip-path:inset(0 76% 0 0 round 26px)}23%,86%{opacity:1;clip-path:inset(-80px);transform:none}100%{opacity:0;transform:translate(25%,-60px) scale(.35)}}
@keyframes tilt{from{transform:perspective(250px) rotateY(-16deg)}to{transform:perspective(250px) rotateY(16deg)}}
@media(max-width:650px){.gallery main button{gap:5px;font-size:12px}.filters button{font-size:12px;padding:7px 5px}.filters{gap:1%}#wall{grid-template-columns:repeat(3,1fr);gap:12px 2px}#wall strong{font-size:12px}#wall .medal{width:50px}.gallery{padding-inline:7px}.gallery main{gap:4vw}}
@media(prefers-reduced-motion:reduce){.notice,.medal{animation:none}}
</style><button id="entry"></button><button id="token" hidden><i></i>拾取${names[keys.indexOf(id)]}碎片</button><dialog></dialog>`
const $=s=>ui.querySelector(s),entry=$('#entry'),token=$('#token'),d=$('dialog')
const tones=['#92caff','#ffd48a','#efa6ff']
function star(i,on=true){
 const dust=on?Array.from({length:72},(_,j)=>{
 let t=j*2.4,r=12+33*((j*37%73)/73),x=r*Math.cos(t),y=r*Math.sin(t)*.37-.29*x
 return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(j%6?.69:1.34)+'" opacity="'+(.35+j%6*.12)+'"/>'
 }).join(''):''
 return '<i class="orbitSpark '+(on?'':'unlit')+'" style="--t:'+tones[i]+'" aria-hidden="true"><svg viewBox="-50 -57 100 114"><g>'+dust+'</g><path d="M0 -55 C2 -7 3 -2 36 0 C3 2 2 7 0 55 C-2 7 -3 2 -36 0 C-3 -2 -2 -7 0 -55Z"/></svg></i>'
}
const paint=`
i.orbitSpark{display:block;position:relative;flex:none;width:78px;height:90px;margin:auto;pointer-events:none;filter:none!important;overflow:visible;background:none!important;clip-path:none!important}
i.orbitSpark::before,i.orbitSpark::after{display:none!important}
i.orbitSpark svg{width:100%;height:100%;display:block;overflow:visible;stroke:none;fill:var(--t);filter:drop-shadow(0 0 6px var(--t));animation:breathS 3.6s infinite ease-in-out}
i.orbitSpark path{fill:white;filter:drop-shadow(0 0 5px var(--t)) drop-shadow(0 0 13px var(--t))}
i.orbitSpark g{animation:driftS 6s ease-in-out infinite alternate}
i.orbitSpark.unlit svg{animation:none;filter:none}i.orbitSpark.unlit path{fill:none;stroke:#bdcce2;stroke-width:3;filter:none}
@keyframes breathS{50%{transform:translateY(-4%) scale(.92);opacity:.8}}
@keyframes driftS{to{transform:rotate(27deg) scale(.88)}}
@media(prefers-reduced-motion:reduce){i.orbitSpark svg,i.orbitSpark g{animation:none}}
`
const css=document.createElement('style')
css.textContent=paint+`
.gallery main{position:relative;gap:0;justify-content:space-around;margin:5px auto 12px;width:min(100%,650px)}
.gallery main button{width:33%;flex-direction:column;gap:0;line-height:1.6;z-index:1}
.gallery main i.orbitSpark{width:clamp(32px,6vh,54px);height:clamp(37px,7vh,62px);opacity:1}
.gallery main.joined:before{content:'';position:absolute;top:clamp(18px,3.5vh,31px);left:17%;right:17%;height:1px;background:linear-gradient(90deg,#ffeab744,#fff2c8,#ffeab744) 0 0/50% 100%;animation:threadS 4s linear infinite;box-shadow:0 0 6px #ffda8a}
@keyframes threadS{to{background-position:100% 0}}
#token i.orbitSpark{width:100px;height:114px;margin-bottom:2px}
#flight.orbitSpark{position:fixed;width:110px;height:126px;margin:0;left:0;top:0}
#detail i.orbitSpark,dialog>i.orbitSpark{width:min(29vw,21vh);height:min(33vw,24vh)}
`
ui.append(css)
if(keys.includes(id))token.querySelector('i').outerHTML=star(keys.indexOf(id))
if(id==='home'){
 const style=document.createElement('style')
 style.textContent=paint+'#atlas #track span,.orbit-shard{font-size:0!important;filter:none!important;overflow:visible!important}#track span i.orbitSpark,.orbit-shard i.orbitSpark{width:34px;height:39px;margin:-6px -9px}#track span:before,#track span:after{display:none!important}'
 document.head.append(style)
 const decorate=()=>{const track=document.getElementById('track');if(!track)return
 function fill(){const p=get(key);track.querySelectorAll('span').forEach((el,i)=>{if(i<3&&!el.querySelector('.orbitSpark'))el.innerHTML=star(i,!!p[keys[i]])})}
 fill();new MutationObserver(fill).observe(track,{childList:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate);else decorate()
}

function update(){entry.textContent='✧ 旅程成就　·　碎片 '+count()+' / 3'+(id==='qiye'?'　J':'');if(keys.includes(id)&&!get(key)[id])localStorage.removeItem('orbit.time.'+id)}
update();addEventListener('storage',update)
let locked,done,busy=false
function begin(){
 locked=document.pointerLockElement
 if(id==='qiye'){window.qiyeInteractionOpen=true;const a=window.HOLLOWMOOR;if(a)Object.keys(a.keys).forEach(k=>a.keys[k]=false)}
 if(locked)document.exitPointerLock()
 busy=true;token.hidden=true
}
function close(){d.close();d.className="";busy=false;done?.();done=null;if(locked)locked.requestPointerLock()?.catch(()=>{});else if(id==='qiye')window.qiyeInteractionOpen=false}
d.oncancel=e=>{e.preventDefault();if($('#detail')&&!$('#detail').hidden)$('#detail').hidden=true;else close()}
const archive='orbit.final.badges', newKey='orbit.unseen', worldLabels=['回声','绮夜','绘梦','生日旅程']
const rows=[
[0,'鲸落星河','完成乘鲸巡游','你曾乘着鲸鱼，穿过一整片银河。','M12 27Q20 38 32 24Q42 18 48 23Q50 33 36 37Q20 43 12 27ZM14 30Q7 26 10 19Q17 20 17 28Q16 19 23 17Q23 25 14 30M37 19Q40 11 45 15M36 19Q34 14 30 16M41 27h1'],
[0,'指尖旋律','奏完生日歌','星星听见了你的旋律。','M22 39V18L42 13V34M22 24L42 19M22 39a6 4 -20 1 1-12 2a6 4 -20 1 1 12-2M42 34a6 4 -20 1 1-12 2a6 4 -20 1 1 12-2'],
[0,'宇宙来信','完成手势组句','原来，宇宙也能听懂你的话。','M12 20H44V41H12ZM12 20L28 33L44 20M12 41L23 29M44 41L33 29M23 15H33'],
[0,'追星的人','主动召唤流星雨','今晚的流星为你而来。','M44 11L27 33L25 26L18 24ZM12 41L19 34M21 44L27 38M12 32L16 28',1],
[0,'再坐一次！','再次完成乘鲸巡游','看来刚刚还没玩够。','M14 24A15 15 0 1 1 19 40M13 15L14 25L23 23M23 26Q28 20 32 26L23 35H33',1],
[1,'二十一个我','集齐乐园的 21 个自我','原来，你有这么多种模样。','M13 23Q14 14 22 18Q31 23 13 38H26M32 22L38 17V38M32 38H44'],
[1,'今夜不散场','观看终极盛典','灯火未熄，快乐继续。','M28 10V19M28 29V45M14 24H22M34 24H43M18 14L23 19M33 29L38 34M18 34L23 29M33 19L38 14M12 34L17 42M45 32L39 40'],
[1,'离星星最近的人','乘摩天轮抵达最高点','这一刻，整座乐园都在你脚下。','M42 25A14 14 0 1 1 14 25A14 14 0 1 1 42 25M14 25H42M28 11V39M18 15L38 35M18 35L38 15M19 45L28 25L37 45'],
[1,'心愿收藏家','敲响心愿之钟','有些愿望，已经被悄悄记下了。','M14 37Q19 33 19 24A9 9 0 0 1 37 24Q37 33 42 37ZM25 41Q28 45 31 41M28 11V15M13 19L10 24M43 19L46 24'],
[1,'胆子还挺大','完成跳楼机体验','刚刚有没有偷偷闭眼？','M20 15H36L32 24H24ZM28 24V43M20 35L28 43L36 35M14 21V31M42 21V31',1],
[1,'童心未泯','乘坐旋转木马','长大了也可以坐旋转木马。','M11 24L28 12L45 24Q41 31 36 24Q28 31 20 24Q15 31 11 24M16 29V40M28 29V40M40 29V40M14 41H42M22 24L28 12L34 24'],
[1,'资深游客','体验十种不同的游乐设施','看来你今天不打算回去了。','M10 23L39 14L42 22Q37 27 45 29L47 34L17 43L15 37Q21 32 13 30ZM32 18L33 22M34 26L35 30M36 34L37 37',1],
[2,'拾花的人','完成一局接花瓣','接住了一小片春天。','M16 38Q12 18 42 12Q43 42 16 38ZM13 43L35 21M22 33L32 31M26 30V24'],
[2,'春日调色师','保存花园配色','这片花园，留下了你的颜色。','M29 44C6 43 8 15 26 13S52 31 40 31Q28 28 32 36Q36 43 29 44ZM18 29h2M21 22h2M28 18h2M36 22h2'],
[2,'世界有了颜色','完成绘梦染色','你走过的地方，春天便来了。','M12 31A16 16 0 0 1 44 31M17 31A11 11 0 0 1 39 31M22 31A6 6 0 0 1 34 31M11 36H45M18 41H38'],
[2,'花瓣收藏家','单局接住十片花瓣','你是不是想把整个春天带走？','M28 21C16 5 40 5 28 21C42 7 49 30 34 27C51 35 26 48 31 32C26 52 11 34 23 30C4 31 18 9 28 21ZM31 26A3 3 0 1 1 25 26A3 3 0 1 1 31 26',1],
[2,'写给未来','留下给未来的自己的话','未来的你，会收到吗？','M11 25L46 12L34 44L26 32L11 25ZM26 32L46 12M26 32L21 39L20 30'],
[3,'初遇星海','进入星海','第一次，和这片星空见面。','M27 10L31 24L46 28L31 32L27 46L24 32L10 28L24 24Z'],
[3,'听见自己','拾取回声碎片','银河记住了你的声音。','M11 28H16L19 21L23 37L28 12L33 43L37 21L41 28H45'],
[3,'遇见自己','拾取绮夜碎片','今晚，你遇见了哪一个自己？','M19 37L13 33L16 21L28 12L40 21L43 33L37 37ZM19 37L28 12L37 37M14 43H42'],
[3,'描绘自己','拾取绘梦碎片','下一笔，想添上什么颜色？','M17 31L37 13Q46 9 42 20L24 37ZM17 31Q10 31 12 44Q26 45 24 37M23 26L30 32'],
[3,'星海漫游者','收齐三枚碎片','三处星光，终于相遇。','M28 10L34 20L28 30L22 20ZM18 25L24 35L18 44L12 35ZM38 25L44 35L38 44L32 35Z'],
[3,'第21次公转','拼合三枚碎片','新一圈的旅程，就从这里开始。','M41 28A13 13 0 1 1 15 28A13 13 0 1 1 41 28M14 29Q-2 46 29 34Q60 22 41 21'],
[3,'掌心奇迹','召唤生日蛋糕','星光落在了你的掌心。','M14 25H42V40H14ZM14 30Q18 36 23 30Q28 36 33 30Q38 36 42 30M28 25V18M27 17Q23 14 29 9Q33 17 27 17M11 44H45'],
[3,'心愿已送达','吹灭蜡烛','星空替你保守秘密。','M11 24H32A5 5 0 1 0 27 19M14 29H41A4 4 0 1 0 37 25M18 34H31A5 5 0 1 1 26 39'],
[3,'天选之人','首次抽中真正的礼物','百分之一，偏偏就是你。','M11 18L21 25L28 13L35 25L45 18L40 36H16ZM17 41H39M28 26V31',2],
[3,'火眼金睛','直接找到金星','七个盒子，也没能骗过你的眼睛。','M9 28Q28 5 47 28Q28 51 9 28ZM35 28A7 7 0 1 1 21 28A7 7 0 1 1 35 28M28 25V31M25 28H31',1],
[3,'时间旅行者','回溯后找到金星','谁说时间不能倒流？','M16 12H40M16 44H40M19 13C19 31 37 25 37 43H19C19 25 37 31 37 13ZM23 20H33M23 39L28 35L33 39',1],
[3,'共犯','替金星保守秘密','刚才的事情，我们都没看见。','M20 14L23 24L33 27L23 30L20 40L17 30L8 27L17 24ZM36 25L38 32L45 34L38 36L36 43L34 36L27 34L34 32Z',1],
[3,'极具耐心','连续三次只排除一个错误答案','你是真的一点都不着急。','M44 28A16 16 0 1 1 12 28A16 16 0 1 1 44 28M28 17V28L36 32',1],
[3,'命运掌握在自己手里','亲手将概率上调至 100%','概率这种东西，自己改就好了。','M10 35L20 33L28 37L42 29Q48 30 43 35L31 43L11 40M27 10L30 18L38 21L30 24L27 32L24 24L16 21L24 18Z',1],
[3,'被偏爱的例外','让金星飞进选中的盒子','这颗星星，自己换了座位。','M39 14Q23 20 32 32Q37 38 44 34A16 16 0 1 1 39 14M38 18L40 23L45 25L40 27L38 32L36 27L31 25L36 23Z',1],
[3,'成年人不做选择','选择我全都要','小孩子才做选择。','M11 27H29V43H11ZM19 27V43M33 23H45V38H33ZM21 23V14H36V19M11 32H29M33 28H45',1],
[3,'寿星特权','使用生日特权','今天，听你的。','M28 12L41 21L36 39L20 39L15 21ZM15 21H41M28 12L22 21L28 39L34 21Z'],
[3,'欲擒故纵','等到礼物回来找你','差一点，礼物就要追出去了。','M15 17C-3 45 34 54 39 24M36 12L39 18L46 20L39 22L36 29L34 22L27 20L34 18ZM14 31Q18 40 28 37',1],
[3,'口是心非','再次拒收礼物','说好的不要呢？','M28 42L14 28C4 14 21 9 28 20C35 9 52 14 42 28ZM12 27H44M28 20V42',1],
[3,'礼物签收人','拆开礼物','今日的惊喜已经签收。','M12 21H44V27H12ZM15 27V42H41V27M28 21V42M28 21C7 19 21 4 28 21C35 4 49 19 28 21'],
[3,'一封给你的信','读完信件','纸很轻，装得下许多心意。','M16 14H36L41 19V42H16ZM21 22H34M21 28H36M21 34H29'],
[3,'下一次公转','完成整个旅程','带着今天的星光，继续出发。','M10 33Q20 21 34 26L29 17L46 26L34 40L35 31Q24 27 10 33Z']
]
const colors=['#9dccff','#ffc575','#edaeff','#f3d28c']
const data=()=>get(archive)
const previous=data()
for(const n of ['神准','引力大师','坚持不懈','贪心一点也没关系','宇宙吞噬者','逃跑专家','全宇宙都在追你'])if(previous[n])rows.push([3,n,'往期纪念','保留自早先的礼物星河。',rows[17][4],1])
let pending=JSON.parse(sessionStorage.getItem('orbit.queue')||'[]').filter(n=>data()[n]),notifying=false
function grant(n,quiet=false,stamp=Date.now()){
 const a=data()
 if(a[n]||!rows.some(r=>r[1]===n))return
 a[n]=stamp;localStorage.setItem(archive,JSON.stringify(a))
 if(quiet)return
 localStorage.setItem(newKey,JSON.stringify({...get(newKey),[n]:1}))
 pending.push(n);saveQueue();refresh();pump()
}
function saveQueue(){sessionStorage.setItem('orbit.queue',JSON.stringify(pending))}
function refresh(){entry.classList.toggle('fresh',Object.keys(get(newKey)).length>0)}
function scan(quiet=false){
 const e=get('echo10'),p=get(key),q=get('qiye21-carnival-save-v1'),h=get('birthday.huimeng.v1'),g=h.games||{},live=window.HOLLOWMOOR
 const rides=new Set([...(q.done||[]),...(live?.S?.done||[])])
 const earned=data()
 function hit(i,test,time){let name=rows[i][1];if(test&&!earned[name])grant(name,quiet,time||(quiet?-1:Date.now()))}
 hit(0,localStorage.orbitWhale);hit(1,e.music);hit(2,e.word);hit(4,Number(localStorage.orbitRides)>=2)
 hit(5,Object.keys(get('qiye21-selves')).length>=21)
 hit(6,rides.has('finale'))
 const ride=live?.S?.ride
 hit(7,rides.has('ferris')||ride?.key==='ferris'&&ride.seat.parent.parent.getWorldPosition(new live.THREE.Vector3()).y>28.92)
 hit(8,rides.has('witch'));hit(9,rides.has('drop'));hit(10,rides.has('carousel')||ride?.key==='carousel')
 hit(11,Array.from(rides).filter(x=>!['finale','ghosts','lanterns','fireworks'].includes(x)).length>=10)
 hit(12,g.lastPetals);hit(13,g.garden?.some(v=>v!=null));hit(14,h.finished);hit(15,g.lastPetals?.count>=10);hit(16,String(h.future||'').trim())
 hit(17,localStorage.orbitSeen||keys.some(k=>p[k])||localStorage.orbitCompleted)
 keys.forEach((k,i)=>hit(18+i,p[k],+localStorage.getItem('orbit.time.'+k)))
 hit(21,keys.every(k=>p[k]));hit(38,localStorage.orbitCompleted)
}
function mark(r,dim=false){
 const color=r[5]===2?'#ffe376':colors[r[0]]
 return '<i class="medal" style="--tone:'+color+'"><svg viewBox="0 0 56 56" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="'+(dim&&r[5]?'M21 22A7 7 0 1 1 32 28Q28 30 28 34M28 40v.1':r[4])+'"/></svg></i>'
}
let chime
function audioReady(){try{chime??=new AudioContext();if(chime.state==='suspended')chime.resume().catch(()=>{})}catch{}}
addEventListener('pointerdown',audioReady,{once:true,capture:true})
function playChime(r){
 if(localStorage.orbitMuted==='1'||id==='huimeng'&&get('huimeng.music.v1').muted||id==='echo'&&get('echo.reverie.v1').muted)return
 if(id==='home')window.dimUntil=performance.now()+1200
 if(id==='echo')window.dimUntil=performance.now()+1200
 if(id==='finale'&&typeof bell==='function'){
  if(typeof ac!=='undefined'&&ac){bus.gain.setTargetAtTime(duckLevel*.64,ac.currentTime,.09);setTimeout(()=>bus.gain.setTargetAtTime(duckLevel,ac.currentTime,.27),1150)}
  ;(r[5]===2?[660,880,990,1320,1760]:[880,1320]).forEach((f,i)=>bell(f,ac?.currentTime+i*.089,.031,1.34+i*.17))
  return
 }
 audioReady()
 if(!chime||chime.state!=='running')return
 const t=chime.currentTime
 ;[784,1175,1568].forEach((f,i)=>{
 const o=chime.createOscillator(),g=chime.createGain(),s=t+i*.092;o.frequency.value=f;o.connect(g).connect(chime.destination);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.032/(i+1),s+.025);g.gain.exponentialRampToValueAtTime(.0001,s+1.3);o.start(s);o.stop(s+1.4)})
}
function pump(){
 if(notifying||busy||document.hidden||id==='echo'&&document.body.classList.contains('hide')||!pending.length||document.body.classList.contains('flying'))return
 const next=pending.shift(),r=rows.find(x=>x[1]===next);saveQueue()
 if(!r){pump();return}
 notifying=true
 const el=document.createElement('div'),rare=r[5]||0
 if(id==='home')el.style.top='max(142px,21vh)'
 el.className='notice rare'+rare;el.setAttribute('role','status')
 el.innerHTML=mark(r)+'<div><small>'+['成就解锁','隐藏成就解锁','稀有成就解锁'][rare]+'　/　'+worldLabels[r[0]]+'</small><strong>'+r[1]+'</strong><span>'+r[3]+'</span></div>'
 ui.append(el)
 playChime(r)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 for(let j=0;j<16+rare*9;j++){
  const spark=document.createElement('b');el.append(spark);const a=j*2.4,s=35+j%7*6
  spark.animate([{opacity:0},{opacity:1,offset:.3},{opacity:0,transform:'translate('+s*Math.sin(a)+'px,'+s*Math.cos(a)+'px)'}],{delay:380+j*16,duration:1240,fill:'both'})
 }}
 setTimeout(()=>{el.remove();notifying=false;pump()},4100)
}
function board(){
 if(d.open)return
 if(busy||document.body.classList.contains('flying'))return
 scan();begin()
 const p=get(key),a=data()
 d.className='gallery'
 d.innerHTML='<div class="mast"><small>O R B I T　 /　 X X I</small><h2>星海成就图鉴</h2><button id="dismiss" aria-label="收起">×</button></div><main>'+keys.map((k,i)=>'<button class="'+(p[k]?'':'dim')+'">'+star(i,!!p[k])+names[i]+'碎片</button>').join('')+'</main><div class="filters">'+['全部',...worldLabels].map((n,i)=>'<button data-tab="'+(i-1)+'">'+n+'</button>').join('')+'</div><div id="score"></div><section id="wall"></section><div id="detail" hidden></div>'
 $('main').classList.toggle('joined',keys.every(k=>p[k]))
 const detail=$('#detail'),wall=$('#wall')
 function awardInfo(el,r){
  const n=r[1],stamp=a[n],unseen=get(newKey)
  if(unseen[n]){delete unseen[n];localStorage.setItem(newKey,JSON.stringify(unseen));el.classList.remove('fresh');refresh()}
  detail.hidden=false
  detail.innerHTML='<button class="return">‹　返回图鉴</button>'+mark(r)+'<small>'+worldLabels[r[0]]+'　/　'+(['探索成就','隐藏成就','稀有成就'][r[5]||0])+'</small><h2>'+n+'</h2><p>'+r[3]+'</p><span>'+r[2]+'<br>'+(stamp>0?new Date(stamp).toLocaleString('zh-CN'):'此前已获得')+'</span>'
  const si=rows.indexOf(r)-18
  if(si>=0&&si<3){detail.querySelector('.medal').outerHTML=star(si);detail.querySelector('p').innerHTML=texts[si]}
  detail.querySelector('button').onclick=()=>{detail.hidden=true;el.focus({preventScroll:true})}
  detail.querySelector('button').focus({preventScroll:true})
 }
 function display(i){
  const list=rows.filter(r=>i<0||r[0]===i),unseen=get(newKey)
  ui.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tab===i)))
  $('#score').textContent='已点亮　'+list.filter(r=>a[r[1]]).length+' / '+list.length
  wall.innerHTML=''
  for(const r of list){
   const btn=document.createElement('button'),locked=!a[r[1]],secret=locked&&r[5]
   btn.className=locked?'dim':unseen[r[1]]?'fresh':''
   btn.innerHTML=mark(r,locked)+'<strong>'+(secret?'？？？':r[1])+'</strong><span>'+(secret?'隐藏成就':locked?r[2]:'已点亮')+'</span>'
   btn.disabled=locked;btn.onclick=()=>awardInfo(btn,r);wall.append(btn)
  }
  wall.scrollTop=0
 }
 ui.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>display(+b.dataset.tab))
 ui.querySelectorAll('main button').forEach((b,i)=>b.onclick=()=>{
  const k=keys[i]
  if(p[k])awardInfo(b,rows[18+i])
  else if(k===id)close()
  else if(id==='home'&&!document.getElementById('atlas').hidden){close();turn((i-index+4)%3-1)}
  else location.href=(id==='home'||id==='finale'?'':'../')+k+'/'
 })
 $('#dismiss').onclick=close
 display(-1);d.showModal()
}
entry.onclick=board
window.orbitMedals={grant,scan,board,all:()=>rows.filter(r=>data()[r[1]]),mark,rows}
scan(true);refresh()
if(id==='finale')entry.hidden=true
setInterval(()=>{if(!document.hidden){scan();pump()}},500)
addEventListener('pagehide',()=>scan())
addEventListener('storage',refresh)
window.addEventListener('keydown',e=>{if(e.code==='KeyJ'&&!e.repeat&&!e.target.closest('input,textarea,[contenteditable]')){e.stopImmediatePropagation();if(!busy)board();else if($('#dismiss'))close()}else if(busy&&e.key!=='Escape'&&e.key!=='Tab'&&e.key!=='Enter')e.stopImmediatePropagation()},true)
if(id==='qiye')entry.title='按 J 查看旅程成就'
function collect(cb){
 if(busy||get(key)[id])return
 const source=id==='echo'?document.getElementById('token'):token
 const r=source.getBoundingClientRect(),dest=(id==='echo'?document.getElementById('bookLink'):entry).getBoundingClientRect()
 begin();done=cb
 localStorage.setItem(key,JSON.stringify({...get(key),[id]:true}));localStorage.setItem('orbit.time.'+id,Date.now())
 if(id==='echo')window.dispatchEvent(new Event('orbit-picked'))
 const holder=document.createElement('div');holder.innerHTML=star(keys.indexOf(id))
 const gem=holder.firstChild;gem.id='flight';ui.append(gem)
 const tr=(x,y,k)=>'translate('+(x-55)+'px,'+(y-63)+'px) scale('+k+')'
 const mid=tr(innerWidth/2,innerHeight*.44,Math.min(2.1,innerHeight/300))
 gem.animate([{transform:tr(r.width?r.left+r.width/2:innerWidth/2,r.height?r.top+r.height*.4:innerHeight*.55,.86)},{offset:.44,transform:mid,filter:'brightness(1.65)'},{offset:.7,transform:mid},{transform:tr(dest.left+22,dest.top+15,.16)}],{duration:1550,easing:'ease-in-out',fill:'forwards'})
 try{let a=new AudioContext(),o=a.createOscillator(),v=a.createGain();o.frequency.value=1046.5;o.connect(v).connect(a.destination);v.gain.value=.055;v.gain.exponentialRampToValueAtTime(.0001,a.currentTime+1.3);o.start();o.stop(a.currentTime+1.4);o.onended=()=>a.close()}catch{}
 setTimeout(()=>{gem.remove();update();scan();entry.animate([{filter:'brightness(2)'},{filter:'brightness(1)'}],600)
 let i=keys.indexOf(id);d.innerHTML=star(i)+'<h2>'+titles[i]+'</h2><p>'+texts[i]+'</p><button id="leave">返回星域</button>　<button id="stay">留在当前</button>'
 $('#leave').onclick=()=>location.href='journey.html';$('#stay').onclick=close;d.showModal()
 },1550)
}
window.orbitJournal={collect,place(obj,cam,visible,action,near){
 token.hidden=busy||!visible||!!get(key)[id];if(token.hidden)return
 let label=near?(id==='huimeng'?'E 或点击收下':'点击收下'):'靠近拾取'
 if(token.lastChild.textContent!==label)token.lastChild.textContent=label
 let p=obj.position.clone().project(cam);if(Math.abs(p.z)>1||Math.abs(p.x)>1||Math.abs(p.y)>1){token.hidden=true;return}
 token.style.left=(50+p.x*50)+'%';token.style.top=(50-p.y*50)+'%';token.style.scale=Math.min(1,Math.max(.56,5/cam.position.distanceTo(obj.position)));token.style.transformOrigin='0 0';token.onclick=action
}}
if(id==='echo'){token.style.left='50%';token.style.top='44%';token.onclick=()=>collect();setInterval(()=>token.hidden=busy||!!get(key).echo||!['free','near'].includes(window.lakeMode?.()),200)}
})()

