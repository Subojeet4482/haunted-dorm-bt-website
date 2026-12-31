document.querySelectorAll('.dl').forEach(a=>{a.href='https://www.mediafire.com/file/dd1d558v9fwo2t0/HauntedDormBT..apk/file';a.target='_blank';a.rel='noopener'});
let started=false,muted=false;
const playing=[];
// Change sounds by replacing the files in assets/sounds
function play(n,t=0,v=1,rate=1,loop=false){setTimeout(()=>{const a=new Audio('assets/sounds/'+n+'.mp3');a.volume=Math.min(v,1);a.preservesPitch=false;a.playbackRate=rate;a.loop=loop;a.muted=muted;playing.push(a);a.play().catch(()=>{})},t*1000)}
function zap(){bolt.classList.remove('on');void bolt.offsetWidth;bolt.classList.add('on');if(started)play('troll_attack',.1,.8,.6)}
enter.onclick=()=>{enter.disabled=true;started=true;
play('btn_gameStart');play('gs',.4,.9,.75);
play('troll_rage',2.7,2.5);play('troll_rage',2.75,2,.55);play('game_fail',3,1.2,.8);
play('bgm',4.5,.7,.85,true);mute.hidden=false;
gate.classList.add('open');
setTimeout(()=>{gate.remove();scare.querySelector('img').src=document.querySelector('.hero').src;scare.classList.add('go');document.querySelectorAll('section').forEach(s=>s.classList.add('shake'));if(navigator.vibrate)navigator.vibrate([200,80,400])},2700);
setTimeout(()=>{zap();setInterval(zap,9000)},4100)};
function setMute(m){muted=m;playing.forEach(a=>a.muted=m);mute.textContent='Sound: '+(m?'off':'on')}
mute.onclick=()=>setMute(!muted);
document.addEventListener('visibilitychange',()=>{if(started&&document.hidden)setMute(true)});
onpointermove=onpointerdown=e=>{torch.style.setProperty('--x',e.clientX+'px');torch.style.setProperty('--y',e.clientY+'px')};
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('see')),{threshold:.2});
document.querySelectorAll('.ghosts img').forEach(i=>io.observe(i));
