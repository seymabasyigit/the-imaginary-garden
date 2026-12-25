/* The pop-up store: flowers that hang from the ceiling and move, and a stand to walk around. */
window.GARDEN=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* picture, size, note, weight */
const SET={
U:[['orchid',1.15,'Pink Orchid',5],['iris',1,'Iris',2],['violet',.72,'Violet',3],['chamomile',.62,'Chamomile',5],['rice',.8,'Rice Milk',2],['musk',.8,'White Musk',3],['pepper',.4,'Pink Pepper',1]],
A:[['blackorchid',1.25,'Black Orchid',6],['darkiris',1.05,'Iris',2],['darkviolet',.78,'Violet',3],['patchouli',.6,'Patchouli',1.2],['pepper',.42,'Pink Pepper',1.2],['roastrice',.44,'Roasted Rice',.8],['plum',.55,'Black Plum',1]]};
SET.X=[...SET.U,...SET.A];
const cache={};const load=k=>cache[k]||(cache[k]=(()=>{const i=new Image();i.src=`img/n-${k}.webp`;return i})());
const pick=l=>{let t=Math.random()*l.reduce((a,b)=>a+b[3],0);for(const x of l){t-=x[3];if(t<=0)return x}return l[0]};
let P={x:-1e4,y:-1e4,vx:0,vy:0,t:0};
addEventListener('pointermove',e=>{const n=performance.now(),d=Math.max(8,n-P.t);P.vx=P.vx*.5+(e.clientX-P.x)/d*8;P.vy=P.vy*.5+(e.clientY-P.y)/d*8;if(n-P.t>200)P.vx=P.vy=0;P.x=e.clientX;P.y=e.clientY;P.t=n},{passive:true});
addEventListener('pointerleave',()=>P.x=-1e4);
let sy=scrollY,sv=0;addEventListener('scroll',()=>{sv+=(scrollY-sy)*.02;sv=Math.max(-3,Math.min(3,sv));sy=scrollY},{passive:true});
function hang(c,kind,o={}){
 const g=c.getContext('2d'),lab=o.label;let W=0,H=0,D=1,S=[],on=false,raf=0,cur=kind,t0=0,dead=false;
 const make=()=>{const r=c.getBoundingClientRect();W=c.clientWidth;H=c.clientHeight;D=Math.min(devicePixelRatio||1,W>1100?1.5:2);c.width=W*D;c.height=H*D;
  const small=W<760,n=Math.round(W/(small?30:44)*(o.dense||1)),base=(small?74:Math.max(84,W*.072))*(o.size||1);S=[];
  for(let i=0;i<n;i++){const z=Math.pow(Math.random(),.7),x=(i+.5+(Math.random()-.5)*.9)/n*W,L=H*(o.min||.3)+H*((o.max||.8)-(o.min||.3))*Math.pow(Math.random(),1.25),m=6;
   const pts=[];for(let k=0;k<=m;k++)pts.push({x:x,y:L*k/m-30,ox:x,oy:L*k/m-30});
   const s={x,L,z,m,pts,g:o.open===false?0:1,to:1,delay:Math.random()*.5,ph:Math.random()*6.3,fl:[]};dress(s,cur,base);S.push(s)}
  S.sort((a,b)=>a.z-b.z);if(still)draw()};
 const dress=(s,k,b)=>{b=b||s.b;s.b=b;const q=b*(.5+s.z*.75),lead=pick(SET[k]),n=Math.max(2,Math.round(s.L/(q*.78)));s.fl=[];for(let i=0;i<n;i++){const f=Math.random()<.5?lead:pick(SET[k]);const u=1-i/n*.92;s.fl.push({f,u,s:q*f[1]*(.72+Math.random()*.5)*(i?1:1.12),dx:(Math.random()-.5)*q*.5,r:(Math.random()-.5)*1.5});load(f[0])}s.fl.reverse();s.dark=k==='A'};
 const step=(dt,t)=>{const r=c.getBoundingClientRect(),px=P.x-r.left,py=P.y-r.top,fr=performance.now()-P.t<120;sv*=.9;
  for(const s of S){s.g+=(s.to-s.g)*Math.min(1,dt*(s.to?2.6:5));if(s.to===0&&s.g<.03&&s.next&&t>s.at){dress(s,s.next);s.next=null;s.to=1}
   const m=s.m,seg=s.L*Math.max(.02,s.g)/m,wind=Math.sin(t*.7+s.ph+s.x*.004)*.012+Math.sin(t*1.7+s.ph*2)*.005;
   for(let k=1;k<=m;k++){const p=s.pts[k],vx=(p.x-p.ox)*.982,vy=(p.y-p.oy)*.982;p.ox=p.x;p.oy=p.y;p.x+=vx+(wind+sv*.012*(s.ph-3))*k*.55;p.y+=vy+.42;
    const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy),R=W<760?90:150;if(d<R){const f=(1-d/R)*(.4+s.z);p.x+=dx/(d||1)*f*1.5+(fr?P.vx*f*.22:0);p.y+=(fr?P.vy*f*.06:0)}}
   for(let it=0;it<4;it++)for(let k=1;k<=m;k++){const a=s.pts[k-1],b=s.pts[k],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,e=(d-seg)/d;if(k===1){b.x-=dx*e;b.y-=dy*e}else{a.x+=dx*e*.5;a.y+=dy*e*.5;b.x-=dx*e*.5;b.y-=dy*e*.5}}
  }};
 const draw=()=>{g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);let best=null,bd=1e9;const r=lab&&c.getBoundingClientRect(),px=P.x-(r?r.left:0),py=P.y-(r?r.top:0);
  for(const s of S){const q=s.pts,m=s.m;g.globalAlpha=.55+.45*s.z;g.strokeStyle=s.dark?'#6d4a3c':'#8a8060';g.lineWidth=.7+s.z;g.beginPath();g.moveTo(q[0].x,q[0].y);for(let k=1;k<m;k++)g.quadraticCurveTo(q[k].x,q[k].y,(q[k].x+q[k+1].x)/2,(q[k].y+q[k+1].y)/2);g.lineTo(q[m].x,q[m].y);g.stroke();
   for(const f of s.fl){const u=f.u*m,k=Math.min(m-1,u|0),v=u-k,a=q[k],b=q[k+1],x=a.x+(b.x-a.x)*v+f.dx,y=a.y+(b.y-a.y)*v,im=load(f.f[0]);if(!im.naturalWidth)continue;const w=f.s*Math.min(1,.35+s.g*.65),k2=w/Math.max(im.naturalWidth,im.naturalHeight),an=Math.atan2(a.x-b.x,b.y-a.y)+f.r*.5;
    g.setTransform(D*Math.cos(an),D*Math.sin(an),-D*Math.sin(an),D*Math.cos(an),D*x,D*y);g.drawImage(im,-im.naturalWidth*k2/2,-im.naturalHeight*k2/2,im.naturalWidth*k2,im.naturalHeight*k2);
    if(lab){const d=Math.hypot(x-px,y-py);if(d<w*.55&&d-s.z*30<bd){bd=d-s.z*30;best=[f.f[2],x,y+w*.5]}}}
   g.setTransform(D,0,0,D,0,0)}
  if(lab){lab.style.opacity=best?1:0;if(best){lab.textContent=best[0];lab.style.transform=`translate(${Math.max(60,Math.min(W-60,best[1]))}px,${best[2]}px) translate(-50%,6px)`}}};
 const loop=n=>{if(!on||dead)return;const t=n/1000,dt=Math.min(.05,t-t0||.016);t0=t;step(dt,t);draw();raf=requestAnimationFrame(loop)};
 const io=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;if(!still)raf=requestAnimationFrame(loop);else draw()}else if(!v){on=false;cancelAnimationFrame(raf)}});
 make();Object.keys(SET[kind]).forEach(i=>{const im=load(SET[kind][i][0]);still&&im.addEventListener('load',draw)});io.observe(c);let w=W;const rs=new ResizeObserver(()=>{if(Math.abs(c.clientWidth-w)>4){w=c.clientWidth;make()}});rs.observe(c);
 return{set(k){if(k===cur)return;cur=k;const n=performance.now()/1000;SET[k].forEach(f=>load(f[0]));if(still){S.forEach(s=>dress(s,k));draw();return}S.forEach(s=>{s.next=k;s.to=0;s.at=n+.15+s.delay*.8})},kill(){dead=true;on=false;io.disconnect();rs.disconnect();cancelAnimationFrame(raf)}}}

/* a walk around the marble: 36 photographs, dragged or stepped through */
function orbit(el){
 const N=36,s=el.dataset.orbit,c=el.querySelector('canvas'),g=c.getContext('2d'),F=[],name=el.querySelector('.who'),link=el.querySelector('.go'),bs=[...el.querySelectorAll('[data-turn]')];let a=0,to=null,v=0,drag=null,on=false,touched=false,dead=false,asked=false,last=-1;
 const ask=()=>{if(asked)return;asked=true;const order=[];for(const st of[9,3,1])for(let i=0;i<N;i+=st)order.includes(i)||order.push(i);let k=0;const next=()=>{if(dead||k>=order.length)return;const i=order[k++],m=new Image();m.onload=()=>{F[i]=m;last=-1;on||paint();next()};m.onerror=next;m.src=`img/orb${s}-${String(i).padStart(2,'0')}.webp`};next();next();next();next()};
 const near=i=>{for(let d=0;d<=N/2;d++){const x=F[(i+d)%N]||F[(i-d+N)%N];if(x)return x}};
 const paint=()=>{const f=((a%N)+N)%N,i=Math.floor(f),m=f-i;if(Math.abs(f-last)<.004)return;last=f;const A=near(i),B=near((i+1)%N);if(!A)return;g.globalAlpha=1;g.drawImage(A,0,0,c.width,c.height);if(B&&B!==A&&m>.02){g.globalAlpha=m;g.drawImage(B,0,0,c.width,c.height)}
  const k=Math.round(f/9)%4;if(el._k!==k){el._k=k;const b=bs[k];name.textContent=b.textContent;link.href=b.dataset.href;bs.forEach((x,j)=>x.setAttribute('aria-pressed',j===k))}};
 let t0=0;const loop=n=>{if(!on||dead)return;const dt=Math.min(.05,(n-t0)/1000||.016);t0=n;if(drag===null){if(to!==null){a+=(to-a)*Math.min(1,dt*4.5);if(Math.abs(to-a)<.01){a=to;to=null}}else if(Math.abs(v)>.02){a+=v*dt;v*=Math.pow(.06,dt)}else if(!touched&&!still)a+=dt*1.5;else{const q=Math.round(a);a+=(q-a)*Math.min(1,dt*6)}}paint();requestAnimationFrame(loop)};
 const go=x=>{touched=true;const f=((a%N)+N)%N;let d=((x-f)%N+N)%N;if(d>N/2)d-=N;to=a+d;v=0;if(still){a=to;to=null;paint()}};
 c.addEventListener('pointerdown',e=>{drag=e.clientX;touched=true;to=null;v=0;c.setPointerCapture(e.pointerId);el.classList.add('held')});
 let lt=0;c.addEventListener('pointermove',e=>{if(drag===null)return;const d=e.clientX-drag,n=performance.now();drag=e.clientX;const q=-d/Math.min(900,c.clientWidth)*N*.62;a+=q;v=v*.6+q/Math.max(.008,(n-lt)/1000)*.4;lt=n;still&&paint()});
 const up=()=>{drag=null;v=Math.max(-26,Math.min(26,v));el.classList.remove('held')};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 c.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(Math.round(a)+(e.key==='ArrowRight'?1:-1)*3)}});
 bs.forEach((b,i)=>b.onclick=()=>go(i*9));
 const io=new IntersectionObserver(e=>{const w=e[0].isIntersecting;if(w){ask();if(!on){on=true;t0=performance.now();requestAnimationFrame(loop)}}else on=false},{rootMargin:'60% 0px'});io.observe(el);
 return{kill(){dead=true;on=false;io.disconnect()}}}
let live=[];
return{clear(){live.forEach(x=>x.kill());live=[]},start(root){this.clear();root.querySelectorAll('canvas[data-hang]').forEach(c=>{const o=JSON.parse(c.dataset.o||'{}');o.label=c.parentElement.querySelector('.note');const h=hang(c,c.dataset.hang,o);c._hang=h;live.push(h)});root.querySelectorAll('[data-orbit]').forEach(e=>live.push(orbit(e)))}}
})();
