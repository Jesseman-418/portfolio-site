const projects = [
  ['DocQA', 'Retrieval-augmented generation', 'Python · FAISS · Sentence Transformers', 'docqa-ai', 'shot-0'],
  ['Predictive maintenance', 'ML systems', 'Python · FastAPI · Feature drift', 'predictive-maintenance-ml', 'shot-1'],
  ['Data cleaning', 'Agent evaluation', 'OpenEnv · Reinforcement learning · Docker', 'data-cleaning-env', 'shot-2', 'https://jesse1811-data-cleaning-env.hf.space/web/'],
  ['Model robustness', 'ML research', 'TensorFlow · Multi-agent RL · MNIST', 'adversarial-marl-defense', 'shot-4'],
  ['Webhook Studio', 'Backend engineering', 'Go · TypeScript · HMAC', 'webhook-studio', 'webhook'],
  ['Ticket routing', 'Natural language processing', 'TF-IDF · Logistic regression · FastAPI', 'support-ticket-routing', 'shot-3'],
  ['Obelisk', 'Web design', 'JavaScript · Canvas · CSS', 'obelisk-by-meridius', 'obelisk', 'https://obelisk-by-meridius.vercel.app/'],
  ['Contact tracing', 'IEEE research', 'BallTree · Python · scikit-learn', 'Contact-Tracing-using-Ball-tree-Algorithm', 'spatial', 'https://doi.org/10.1109/ICNWC60771.2024.10537381']
];
const skills = {
  'AI & data': ['TensorFlow','PyTorch','scikit-learn','NumPy','pandas','Jupyter'],
  'Languages': ['Python','TypeScript','JavaScript','Go','C++','Java'],
  'Web & APIs': ['React','Next.js','Node.js','FastAPI','Tailwind CSS'],
  'Databases': ['PostgreSQL','MySQL','MongoDB','Redis','Supabase'],
  'Cloud & tools': ['Git','GitHub','Docker','AWS','Vercel']
};
const logoNames = {'C++':'cplusplus','AWS':'amazonwebservices'};
for (const [row, [category, tools]] of Object.entries(skills).entries()) {
  const labels = tools.map((name, index) => {
    const icon = logoNames[name] || name.toLowerCase().replace(/[. -]/g,'');
    const tilt = [-5,4,-3,-7,5,-2][index];
    return `<span class="sticker" style="--tilt:${tilt}deg;--phase:-${(row * 11 + index * 17) % 61 / 10}s"><img alt="" src="/portfolio/logos/${icon}.svg">${name}</span>`;
  });
  document.querySelector('#categories').insertAdjacentHTML('beforeend',
    `<div class="skill-row"><h3>${category}</h3><div class="stickers">${labels.join('')}</div></div>`);
}

function card([name,category,stack,repo,image,url]) {
  const cover = `<img src="/portfolio/media/${image}.webp" alt="" draggable="false">`;
  const label = image === 'spatial' ? 'Read publication' : 'Open live demo';
  const live = url ? `<a href="${url}" aria-label="${label} for ${name}" title="${label}">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="2"/><path d="M8 8Q4 12 8 16M16 8Q20 12 16 16M5 5Q-2 12 5 19M19 5Q26 12 19 19"/></svg></a>` : '';
  return `<article class="project glow" tabindex="0" aria-label="${name}">
    <div class="cover ${image}">${cover}</div>
    <div class="overlay"><div class="title"><h3>${name}</h3>
    <div class="links"><a href="https://github.com/Jesseman-418/${repo}" aria-label="${name} on GitHub" title="GitHub"><img src="/portfolio/logos/github.svg" alt=""></a>${live}</div></div>
    <span class="tag">${category}</span>
    <div class="stack">${stack.split(' · ').map(tool=>'<span>'+tool+'</span>').join('')}</div></div>
  </article>`;
}

const gallery = document.querySelector('.gallery');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const lanes = Array.from(document.querySelectorAll('.lane'), (lane,index)=>{
  const track = lane.querySelector('.track');
  const set = document.createElement('div');
  set.className='set';
  set.innerHTML=projects.slice(index*4,index*4+4).map(card).join('');
  track.append(set);
  // Copies keep both edges filled even on a wide monitor.
  for(let i=0;i<Math.ceil(innerWidth/900);i++){
    const copy=set.cloneNode(true);
    copy.setAttribute('aria-hidden','true');
    copy.querySelectorAll('a,article').forEach(el=>el.tabIndex=-1);
    track.append(copy);
  }
  lane.scrollLeft = index ? set.offsetWidth*.44 : set.offsetWidth*.075;
  return {lane,set,direction:index?-1:1,carry:0};
});
const pause=document.querySelector('#pause');
let paused=reduced.matches;
function syncButton(){
  pause.classList.toggle('paused',paused);
  pause.title=paused?'Play gallery':'Pause gallery';
  pause.setAttribute('aria-label',pause.title);
}
syncButton();
pause.onclick=()=>{paused=!paused;syncButton()};
let hovering=false;
gallery.addEventListener('pointerover',e=>{hovering=e.pointerType==='mouse'});
gallery.addEventListener('pointerleave',()=>{hovering=false});
let openCard=null;
gallery.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&!e.target.closest('a'))e.preventDefault();
});
document.addEventListener('click',e=>{
  if(e.target.closest('a'))return;
  const selected=e.pointerType==='mouse'?null:e.target.closest('.project');
  openCard?.classList.remove('open');
  openCard=selected===openCard?null:selected;
  openCard?.classList.add('open');
});
function slide(dt){
  if(paused||openCard||hovering||gallery.contains(document.activeElement))return;
  for(const row of lanes){
    row.carry+=dt*60;
    const pixels=Math.floor(row.carry);
    row.carry-=pixels;
    const width=row.set.offsetWidth;
    row.lane.scrollLeft=(row.lane.scrollLeft+pixels*row.direction+width)%width;
  }
}

const field=document.querySelector('#field');
const waves=document.querySelector('#waves');
const ctx=field.getContext('2d');
const wave=waves.getContext('2d');
let pointer=null, nodes=[], time=0;
const root=document.documentElement;
const crest=document.querySelector('#crest-cursor');
const streamCursor=new URLSearchParams(location.search).get('cursor')==='stream';
root.classList.toggle('stream',streamCursor);
function resetPointer(){
  pointer=null;
  if(streamCursor)root.classList.remove('tracking');
}
function trackPointer(e){
  if(e.pointerType!=='mouse')return resetPointer();
  const {clientX:x,clientY:y}=e;
  if(streamCursor){
    crest.style.transform='translate3d('+(x-19)+'px,'+(y-19)+'px,0)';
    if(!root.classList.contains('tracking'))root.classList.add('tracking');
  }
  if(!reduced.matches)pointer=[x,y];
}
const movement=streamCursor && 'onpointerrawupdate' in window ? 'pointerrawupdate' : 'pointermove';
document.addEventListener(movement,trackPointer,{passive:true});
document.addEventListener('pointerover',trackPointer,{passive:true});
document.addEventListener('pointercancel',resetPointer);
document.documentElement.addEventListener('pointerleave',resetPointer);
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetPointer()});
function resize(){
  const scale=Math.min(devicePixelRatio,1.5);
  for(const layer of [field,waves]){
    layer.width=Math.round(layer.clientWidth*scale);
    layer.height=Math.round(layer.clientHeight*scale);
    layer.getContext('2d').setTransform(scale,0,0,scale,0,0);
  }
  nodes=[];
  for(let y=0;y<innerHeight+100;y+=105){
    for(let x=0;x<innerWidth+100;x+=110)nodes.push([x+Math.random()*88,y+Math.random()*85,Math.random()*6]);
  }
  drawField();drawWaves();
}
function drawField(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  const points=nodes.map(([x,y,p])=>[x+12*Math.cos(time*.24+p),y+10*Math.sin(time*.29+p)]);
  if(pointer){
    const [x,y]=pointer;
    const g=ctx.createRadialGradient(x,y,0,x,y,216);
    g.addColorStop(0,x<innerWidth/2?'#3077ff35':'#ca145634');
    g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-216,y-216,432,432);
  }
  points.forEach(([x,y],i)=>{
    ctx.fillStyle='#d4dafa4a';ctx.fillRect(x,y,1.6,1.6);
    if(!pointer||Math.hypot(x-pointer[0],y-pointer[1])>240)return;
    for(let j=i+1;j<points.length;j++){
      const [a,b]=points[j];
      if(Math.hypot(x-a,y-b)>148)continue;
      const light=Math.max(0,1-Math.hypot((x+a)/2-pointer[0],(y+b)/2-pointer[1])/210);
      ctx.strokeStyle='rgba(203,204,246,'+light*.29+')';
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
    }
  });
}
function drawWaves(){
  const w=waves.clientWidth,h=waves.clientHeight;
  wave.clearRect(0,0,w,h);
  const gradient=wave.createLinearGradient(0,0,w,0);
  gradient.addColorStop(0,'#297fff85');gradient.addColorStop(.34,'#1864e40b');
  gradient.addColorStop(.5,'#0000');gradient.addColorStop(.66,'#c715550c');
  gradient.addColorStop(1,'#ff246d8a');
  wave.strokeStyle=gradient;wave.lineWidth=.7;
  for(let i=0;i<34;i++){
    wave.beginPath();
    for(let x=0;x<=w+8;x+=8){
      const u=x/w,v=i/33;
      const y=h*(.55+.165*Math.sin(7.7*u+time*.28+v*1.7)+.115*Math.cos(14*u-time*.17+v*2.8)+.11*v);
      wave.lineTo(x,y);
    }
    wave.stroke();
  }
}
let last=0;
function animate(now){
  const elapsed=now-last;
  if(elapsed>=16){
    const dt=Math.min(.08,elapsed/1000);
    last=now;slide(dt);
    if(!reduced.matches){
      time+=dt;drawField();
      if(scrollY<waves.clientHeight+140)drawWaves();
    }
  }
  requestAnimationFrame(animate);
}
reduced.addEventListener('change',()=>{paused=reduced.matches;syncButton();resetPointer();resize()});
window.addEventListener('resize',resize);
resize();
requestAnimationFrame(animate);
