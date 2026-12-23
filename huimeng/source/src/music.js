// Childhood by Scott Buckley, CC BY 4.0. Attribution is available through the music controls.
export function createMusic({duck,notify}){
let settings={volume:.5,muted:false},started=false;
try{Object.assign(settings,JSON.parse(localStorage.getItem('huimeng.music.v1')||'{}'))}catch{}
settings.volume=Math.max(0,Math.min(1,Number(settings.volume)||0));
const audio=new Audio('audio/childhood.mp3');audio.loop=true;audio.preload='metadata';audio.volume=0;
const save=()=>{try{localStorage.setItem('huimeng.music.v1',JSON.stringify(settings))}catch{}};
function start(){if(settings.muted||document.hidden)return;audio.play().then(()=>started=true).catch(()=>{})}
function setVolume(v){settings.volume=Math.max(0,Math.min(1,Number(v)||0));save();if(!settings.muted)start()}
function toggle(){settings.muted=!settings.muted;save();if(!settings.muted)start();return settings.muted}
setInterval(()=>{const target=document.hidden||settings.muted?0:settings.volume*duck();audio.volume=Math.max(0,Math.min(1,audio.volume+(target-audio.volume)*.09));if((settings.muted||document.hidden)&&audio.volume<.002)audio.pause()},90);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&started)start()});
audio.addEventListener('error',()=>notify('音乐加载失败，请确认 audio 文件夹已完整解压。'));
window.addEventListener('pagehide',()=>audio.pause());
return{start,setVolume,toggle,get volume(){return settings.volume},get muted(){return settings.muted}};
}
