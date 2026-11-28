const root=document.documentElement;
const welcome=document.getElementById('welcome');
const enter=document.getElementById('enterSite');
if(enter) enter.addEventListener('click',()=>welcome.classList.add('hide'));
if(sessionStorage.getItem('pa-entered')) welcome?.classList.add('hide');
enter?.addEventListener('click',()=>sessionStorage.setItem('pa-entered','yes'));
const themeButton=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('pa-theme');
if(savedTheme==='dark') root.dataset.theme='dark';
themeButton?.addEventListener('click',()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  if(root.dataset.theme==='light') delete root.dataset.theme;
  localStorage.setItem('pa-theme',root.dataset.theme||'light');
  themeButton.textContent=root.dataset.theme==='dark'?'☀':'☾';
});
const menu=document.getElementById('menuToggle'), nav=document.getElementById('mainNav');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target,target=Number(el.dataset.target);let current=0;
  const step=Math.max(1,Math.ceil(target/28));
  const timer=setInterval(()=>{current=Math.min(target,current+step);el.textContent=current;if(current>=target)clearInterval(timer);},35);
  counterObserver.unobserve(el);
}),{threshold:.7});
document.querySelectorAll('.counter').forEach(el=>counterObserver.observe(el));
const back=document.getElementById('backTop');
window.addEventListener('scroll',()=>back?.classList.toggle('visible',window.scrollY>500));
back?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Optional original background ambience. Browsers require a visitor gesture before audio starts.
const music=document.getElementById('siteMusic');
const musicToggle=document.getElementById('musicToggle');
const soundToggle=document.getElementById('soundToggle');
let clickSounds=true, audioContext;
musicToggle?.addEventListener('click',async()=>{
  if(!music) return;
  if(music.paused){
    try{await music.play();musicToggle.innerHTML='♫ <span>Music on</span>';musicToggle.setAttribute('aria-pressed','true');}
    catch(e){musicToggle.innerHTML='♫ <span>Tap to play</span>';}
  }else{
    music.pause();musicToggle.innerHTML='♫ <span>Music off</span>';musicToggle.setAttribute('aria-pressed','false');
  }
});
soundToggle?.addEventListener('click',()=>{
  clickSounds=!clickSounds;
  soundToggle.innerHTML=clickSounds?'♪ <span>Click sounds on</span>':'♪ <span>Click sounds off</span>';
  soundToggle.setAttribute('aria-pressed',String(clickSounds));
});
function tinyClick(){
  if(!clickSounds) return;
  try{
    audioContext=audioContext||new (window.AudioContext||window.webkitAudioContext)();
    if(audioContext.state==='suspended') audioContext.resume();
    const osc=audioContext.createOscillator(), gain=audioContext.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(720,audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(480,audioContext.currentTime+.045);
    gain.gain.setValueAtTime(.035,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+.055);
    osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+.06);
  }catch(e){}
}
document.querySelectorAll('a.button, .world-card, .theme-toggle, .text-button').forEach(el=>{
  el.addEventListener('click',tinyClick);
});
