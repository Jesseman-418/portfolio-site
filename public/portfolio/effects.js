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

const summaries = {
  'docqa-ai': 'Ask questions about a document and check the source passages behind each answer.',
  'predictive-maintenance-ml': 'Estimate equipment failure risk from sensor readings and monitor changes in incoming data.',
  'data-cleaning-env': 'Test how well an AI agent repairs messy records across three difficulty levels.',
  'adversarial-marl-defense': 'Explore how cooperating agents help a digit classifier recognise deliberately distorted inputs.',
  'webhook-studio': 'Send signed webhooks, simulate failures and inspect each delivery attempt.',
  'support-ticket-routing': 'Classify incoming support requests and route them to the right team.',
  'obelisk-by-meridius': 'Explore a consulting website with interactive case studies, pricing comparisons and a guided enquiry form.',
  'Contact-Tracing-using-Ball-tree-Algorithm': 'Find potential contacts from time-stamped campus locations using nearest-neighbour search.'
};
const gallery = document.querySelector('.gallery');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 800px), (pointer: coarse), (hover: none)');
const pause=document.querySelector('#pause');
const details=document.querySelector('#project-details');
const lanes=Array.from(gallery.querySelectorAll('.lane'),(lane,i)=>({
  lane, direction:i?-1:1, carry:0, elapsed:i?-2:0
}));
let paused=reduced.matches, hovering=false, inView=false;
function syncButton(){
  pause.classList.toggle('paused',paused);
  pause.title=paused?'Play gallery':'Pause gallery';
  pause.setAttribute('aria-label',pause.title);
}
syncButton();
pause.onclick=()=>{paused=!paused;syncButton()};
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting}).observe(gallery);

function mobileCard(index) {
  const [name,,,,image]=projects[index];
  return `<button type="button" class="project glow" data-project="${index}" aria-haspopup="dialog">
    <img src="/portfolio/media/${image}.webp" alt="" draggable="false">
    <span class="caption">${name}<span aria-hidden="true">+</span></span>
  </button>`;
}
function renderLanes(){
  gallery.classList.toggle('compact',compact.matches);
  hovering=false;
  lanes.forEach((row,i)=>{
    const track=row.lane.querySelector('.track');
    const set=document.createElement('div');
    set.className='set';
    set.innerHTML=projects.slice(i*4,i*4+4).map((item,j)=>
      compact.matches?mobileCard(i*4+j):card(item)).join('');
    track.replaceChildren(set);
    // Keep the original set keyboard-accessible and use copies for a seamless wrap.
    const copies=compact.matches?2:Math.ceil(innerWidth/900);
    for(let n=0;n<copies;n++){
      const copy=set.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      copy.querySelectorAll('a,article,button').forEach(el=>el.tabIndex=-1);
      if(compact.matches && n===0)track.prepend(copy);
      else track.append(copy);
    }
    row.set=set;
    row.lane.scrollLeft=compact.matches?set.offsetWidth:set.offsetWidth*(i ? .44 : .075);
  });
}
renderLanes();
compact.addEventListener('change',renderLanes);
gallery.addEventListener('pointerover',e=>{hovering=e.pointerType==='mouse'});
gallery.addEventListener('pointerleave',()=>{hovering=false});
gallery.addEventListener('pointerdown',e=>{
  if(!compact.matches && e.pointerType==='mouse'&&!e.target.closest('a'))e.preventDefault();
});
gallery.addEventListener('click',e=>{
  const button=e.target.closest('[data-project]');
  if(!button)return;
  const [name,category,stack,repo,image,url]=projects[button.dataset.project];
  const liveLabel=image==='spatial'?'Read paper':'Live demo';
  details.querySelector('.detail-body').innerHTML=`
    <img class="detail-image" src="/portfolio/media/${image}.webp" alt="">
    <div class="detail-copy">
      <small>${category}</small><h2 id="project-title">${name}</h2>
      <p>${summaries[repo]}</p><p class="technology">${stack}</p>
      <div class="actions"><a class="primary" href="https://github.com/Jesseman-418/${repo}"><img src="/portfolio/logos/github.svg" alt="">GitHub <span class="arrow" aria-hidden="true">→</span></a>
      ${url?`<a href="${url}">${liveLabel} <span class="arrow" aria-hidden="true">→</span></a>`:''}</div>
    </div>`;
  details.showModal();
  details.scrollTop=0;
});
details.querySelector('button').onclick=()=>details.close();
details.addEventListener('click',e=>{if(e.target===details)details.close()});
details.addEventListener('close',()=>{for(const row of lanes)row.elapsed=Math.min(0,row.elapsed)});

// Native horizontal scrolling keeps vertical page gestures and pinch zoom available.
for(const row of lanes){
  const {lane}=row;
  let settle;
  lane.addEventListener('touchstart',()=>{row.touching=true},{passive:true});
  const release=()=>{row.touching=false;row.elapsed=-1};
  lane.addEventListener('touchend',release,{passive:true});
  lane.addEventListener('touchcancel',release,{passive:true});
  lane.addEventListener('scroll',()=>{
    if(!compact.matches)return;
    row.elapsed=Math.min(0,row.elapsed);
    clearTimeout(settle);
    settle=setTimeout(()=>{
      if(!compact.matches||row.touching||details.open)return;
      const width=row.set.getBoundingClientRect().width;
      if(lane.scrollLeft<width-1)lane.scrollLeft+=width;
      else if(lane.scrollLeft>=2*width-1)lane.scrollLeft-=width;
    },220);
  },{passive:true});
}
function slide(dt){
  if(!inView||paused||details.open||hovering||gallery.querySelector(':focus-visible'))return;
  for(const row of lanes){
    if(compact.matches){
      if(row.touching)continue;
      row.elapsed+=dt;
      if(row.elapsed>=4.6){
        const step=row.set.getBoundingClientRect().width/row.set.childElementCount;
        row.lane.scrollBy({left:row.direction*step,behavior:reduced.matches?'instant':'smooth'});
        row.elapsed=0;
      }
      continue;
    }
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
let pointer=null, nodes=[], time=0, touchLight=null;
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
// A short touch response replaces the mouse glow on phones.
document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&!reduced.matches)touchLight={x:e.clientX,y:e.clientY,start:time};
},{passive:true});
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
  if(touchLight && (time-touchLight.start>.55 || reduced.matches))touchLight=null;
  const lightPoint=pointer || (touchLight && [touchLight.x,touchLight.y]);
  if(lightPoint){
    const [x,y]=lightPoint;
    ctx.save();
    if(!pointer)ctx.globalAlpha=1-(time-touchLight.start)/.55;
    const g=ctx.createRadialGradient(x,y,0,x,y,216);
    g.addColorStop(0,x<innerWidth/2?'#3077ff35':'#ca145634');
    g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-216,y-216,432,432);ctx.restore();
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
  if(elapsed>=(compact.matches?32:16)){
    const dt=Math.min(.08,elapsed/1000);
    last=now;slide(dt);
    if(!reduced.matches && !details.open){
      time+=dt;
      drawField();
      if(scrollY<waves.clientHeight+140)drawWaves();
    }
  }
  requestAnimationFrame(animate);
}
reduced.addEventListener('change',()=>{paused=reduced.matches;syncButton();resetPointer();resize()});
window.addEventListener('resize',resize);
resize();
requestAnimationFrame(animate);
