const gallery=document.querySelector('.gallery'), group=gallery.querySelector('.group'), track=gallery.querySelector('.track'), pause=document.querySelector('#pause');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const copy=group.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.querySelectorAll('a,article').forEach(el=>el.tabIndex=-1);track.append(copy);
let paused=reduced.matches,hover=false,touch=false,position=0,last=0;
function label(){pause.textContent=paused?'▶ Play gallery':'Ⅱ Pause gallery';pause.setAttribute('aria-pressed',String(paused))}
label();pause.onclick=()=>{paused=!paused;label()};
gallery.onpointerover=e=>{if(e.pointerType==='mouse')hover=true};
gallery.onpointerleave=()=>hover=false;
gallery.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){touch=true;const card=e.target.closest('.card');gallery.querySelectorAll('.open').forEach(el=>el.classList.remove('open'));if(card)card.classList.add('open')}});
document.addEventListener('pointerdown',e=>{if(!gallery.contains(e.target)){touch=false;gallery.querySelectorAll('.open').forEach(el=>el.classList.remove('open'))}});
gallery.style.overflowX='auto';gallery.style.scrollbarWidth='thin';
const canvas=document.querySelector('#field'),ctx=canvas.getContext('2d'),cursor=document.querySelector('#cursor');
let width=0,height=0,time=0,pointer=null,nodes=[];
function resize(){width=innerWidth;height=innerHeight;const scale=Math.min(devicePixelRatio,1.5);canvas.width=width*scale;canvas.height=height*scale;ctx.setTransform(scale,0,0,scale,0,0);nodes=[];for(let y=-1;y<height/125+1;y++)for(let x=-1;x<width/145+1;x++)nodes.push({x:(x+.6*Math.random())*145,y:(y+.6*Math.random())*125,phase:Math.random()*6.28})}
resize();addEventListener('resize',resize);
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!fine.matches)return;pointer=[e.clientX,e.clientY];cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.classList.toggle('on',!reduced.matches&&!e.target.closest('a,button'))});
document.documentElement.onpointerleave=()=>{pointer=null;cursor.classList.remove('on')};
function draw(){ctx.clearRect(0,0,width,height);let points=nodes.map(n=>[n.x+10*Math.cos(time*.22+n.phase),n.y+12*Math.sin(time*.19+n.phase)]);if(pointer){const [x,y]=pointer,g=ctx.createRadialGradient(x,y,0,x,y,195);g.addColorStop(0,'rgba(152,125,255,.16)');g.addColorStop(1,'rgba(152,125,255,0)');ctx.fillStyle=g;ctx.fillRect(x-195,y-195,390,390)}
points.forEach(([x,y],i)=>{ctx.fillStyle='#ada2ce55';ctx.fillRect(x,y,1.6,1.6);for(let j=i+1;j<points.length;j++){const [a,b]=points[j];if(Math.hypot(x-a,y-b)>160)continue;const lit=pointer?Math.max(0,1-Math.hypot((x+a)/2-pointer[0],(y+b)/2-pointer[1])/190):0;ctx.strokeStyle='rgba(179,163,229,'+(.047+lit*.38)+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}})}
function tick(now){const dt=Math.min(.06,(now-last)/1000);last=now;if(!reduced.matches)time+=dt;if(!paused&&!hover&&!touch&&!gallery.contains(document.activeElement)){position+=dt*82;const delta=Math.floor(position);if(delta){position-=delta;gallery.scrollLeft=(gallery.scrollLeft+delta)%group.offsetWidth}}if(!reduced.matches||pointer)draw();requestAnimationFrame(tick)}
reduced.addEventListener('change',()=>{paused=reduced.matches;label();draw()});draw();requestAnimationFrame(tick);
