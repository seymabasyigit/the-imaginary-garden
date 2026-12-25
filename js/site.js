/* Routing, page building, basket and motion. Plain scripts, no build step. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=760;
if(still)document.documentElement.classList.add('still');
const home=$('#home'),page=$('#page'),nav=$('.nav'),menu=$('.menu');
const slug=(s,k)=>SERIES[s].pre+'-'+k,ROUTE={'the-unbloomed':['c','U'],'after-bloom':['c','A'],'the-story':['s'],'pop-up-store':['v']};
for(const s of 'UA')for(const k in KIND)ROUTE[slug(s,k)]=['p',s,k];
const label=(s,k)=>`${SERIES[s].name} ${KIND[k]}`;
/* a small repeatable random, so scattered flowers land in the same place every visit */
const rnd=n=>()=>((n=Math.imul(n^n>>>15,1|n))^(n+=Math.imul(n^n>>>7,61|n))^n>>>14)>>>0;const R=seed=>{const f=rnd(seed);return(a,b)=>a+(f()/4294967296)*(b-a)};

/* ---------- building blocks ---------- */
const pic=(n,sizes,alt,o={})=>{const[w,h,ws]=MAN[n];return`<img src="img/${n}-${ws[0]}.webp" srcset="${ws.map(x=>`img/${n}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${o.eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"${o.p?' data-p':''}>`};
const duo=(d,m,alt,o={})=>{const f=n=>MAN[n][2].map(x=>`img/${n}-${x}.webp ${x}w`).join(', ');return`<picture><source media="(max-width:760px)" srcset="${f(m)}" sizes="100vw" width="${MAN[m][0]}" height="${MAN[m][1]}">${pic(d,'100vw',alt,o)}</picture>`};
const frame=(n,sizes,alt,o={})=>`<div class="ph"${o.r===0?'':' data-r'}>${pic(n,sizes,alt,o)}</div>`;
const bot=(S,note,x,y,k=1,o={})=>{const[a,v,r]=S.bot[note],sp=a[0]==='*',f=sp?a.slice(1):a,w=(v*k*(phone()?1.75:1)).toFixed(1);
 return`<i class="bot ${o.c||''}" data-rot="${r+(o.r||0)}" ${sp?'data-sp':''} style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:min(${w}vw,${(w*1.8).toFixed(1)}vh)" aria-hidden="true">${sp?`<b style="background-image:url(img/v-${f}.webp);background-position:100% 100%"></b>`:`<img src="img/n-${f}.webp" width="${MAN['n-'+f][0]}" height="${MAN['n-'+f][1]}" alt="" loading="lazy" decoding="async">`}</i>`};
const add=(s,k)=>`<button class="add" data-add="${s}:${k}" aria-label="Add ${label(s,k)} to basket">Add to basket</button>`;
const back=(s)=>`<button class="back" data-back="${s||''}"><span aria-hidden="true">←</span> Back</button>`;
const edge=(s,i,seed)=>{const S=SERIES[s],r=R(seed*97+i*31+7),n=S.edge;return[0,1].map(j=>{const L=(i+j)%2===0,y=j?r(58,84):r(14,40);return bot(S,n[(i*2+j)%n.length],phone()?(L?-3.5:103.5):L?r(-1.2,.6):r(99.4,101.2),y,r(.5,.68),{c:'edge',r:r(-20,20)})}).join('')};
const SLOT={d:[[14,26],[86,30],[17,78],[84,77],[25,52],[75,53]],m:[[15,17],[85,14],[16,85],[84,87],[50,8],[52,95]]};
/* fragrance notes in three quick acts, for the collection pages */
const garden=s=>{const S=SERIES[s];return`<section class="garden ${S.cls}" data-garden data-n aria-label="Fragrance notes, ${S.name}"><div class="stage">${S.notes.map(([,l],i)=>`<span data-act="${i}">${l.map((n,j)=>{const p=SLOT[phone()?'m':'d'][j];return bot(S,n,p[0],p[1],phone()?.95:1.12)}).join('')}</span>`).join('')}${S.notes.map(([t,l])=>`<article class="act"><h3>${t}</h3><ul>${l.map(n=>`<li>${n}</li>`).join('')}</ul></article>`).join('')}</div></section>`};
/* photo on the left, notes passing on the right, small pictures scattered around them */
const SCAT={d:[[84,9],[95,45],[74,88],[44,95],[97,76],[60,3],[96,24],[20,98],[93,62],[36,1],[70,10],[88,96]],m:[[14,80],[40,70],[66,84],[90,72],[27,94],[84,96],[52,97],[93,40],[80,58],[96,16],[8,62],[72,66]]};
const ember=(s,k)=>{const S=SERIES[s],p=P[s][k];return`<section class="ember ${S.cls}" data-n aria-label="Fragrance notes, ${S.name}"><div class="grid"><div class="pin">${frame(p.pin,'(max-width:760px) 100vw,67vw',label(s,k),{r:0})}</div><div class="col">${S.notes.map(([t,l],i)=>{const r=R(i*53+k.length*17+(s==='A'?9:2)),sl=SCAT[phone()?'m':'d'];return`<div class="tier" data-tier>${[...l,...l.slice(0,Math.max(2,7-l.length))].map((n,j)=>{const q=sl[(j+i*2)%sl.length];return bot(S,n,q[0]+r(-3,2),q[1]+r(-4,4),j<l.length?r(.5,.66):r(.28,.4),{r:r(-40,40)})}).join('')}<h3>${t}</h3><ul>${l.map(n=>`<li>${n}</li>`).join('')}</ul></div>`}).join('')}</div></div></section>`};
const notes=s=>`<div class="notes">${SERIES[s].notes.map(([t,l])=>`<div><h3>${t}</h3><p>${l.join(', ')}</p></div>`).join('')}</div>`;
const cross=(s,k)=>{const O=SERIES[s].other,S=SERIES[O],all=S.notes.flatMap(n=>n[1]),r=R(k.length*11+(s==='U'?3:8)),cells=[];const C=phone()?3:6,Q=phone()?4:3;for(let y=0;y<Q;y++)for(let x=0;x<C;x++)if(phone()?y<1||y>2:y===0?x!==4:y===1&&x===4)cells.push([x,y]);
 return`<a class="cross" href="#${slug(O,k)}"><section class="${O==='U'?'blush':'burg'}" data-n>${cells.map(([x,y],i)=>bot(S,all[(i*3+1)%all.length],(x+r(.2,.8))/C*100,(y+r(.15,.75))/Q*100,r(.5,.95),{r:r(-50,50)})).join('')}<div class="in"><b>${S.name}</b><span class="go">Discover the ${KIND[k]}</span></div></section></a>`};

/* ---------- pages ---------- */
function product(s,k){
 const S=SERIES[s],p=P[s][k],A=S.cls,set=k==='collectors-set';let e=0;const E=()=>edge(s,e++,k.length);
 const h=c=>`<h1 ${c}><span class="a">${S.a}</span> <span class="b">${S.b}</span><span class="sr"> ${KIND[k]}</span></h1>`;
 const hero=`<section class="dh ${A} ${set?'set '+s:''}" data-n="${phone()&&A==='dark'?'dark':'light'}" style="--hb:${k==='perfume'?'#cfc8c0':k==='hand-cream'?'#dcdcdb':'#c9bba9'};--hp:${k==='bag-charm'?'62%':set?(s==='U'?'100%':'0%'):'50%'};--hy:${k==='perfume'?'0%':'50%'}">${back(S.pre)}<div class="bgp">${pic(phone()&&k!=='bag-charm'?p.card:p.hero,phone()&&k==='bag-charm'?'180vw':'100vw',label(s,k),{eager:1})}</div>${h(phone()||set?'':`style="font-size:${S.fs}"`)}<div class="meta"><b>${KIND[k]}</b></div></section>`;
 const intro=`<section class="intro grid ${A}" data-n>${E()}<div class="lf"><p class="lead" data-t>${p.lead}</p><p class="size">${p.size?p.size:'Perfume, chained hand cream, bag charm and candle'}</p>${add(s,k)}</div>${notes(s)}</section>`;
 const four=`<section class="four grid ${A}" data-n>${E()}<h2 data-t>${set?'Inside the box':'From the same flower'}</h2>${Object.keys(KIND).filter(x=>x!==k).map(x=>`<a href="#${slug(s,x)}">${frame(x==='collectors-set'?'setTall'+s:P[s][x].card,'(max-width:760px) 50vw,24vw',label(s,x))}<h3>${KIND[x]}</h3><span class="go">View details</span></a>`).join('')}</section>`;
 if(set)return hero+intro+`<section class="strip ${s}" data-n="light">${pic(p.open,'(max-width:760px) 200vw,100vw',`${label(s,k)}, closed and open`)}<div><h2 data-t>All four, together</h2></div></section>`+four+cross(s,k);
 /* the boxed photo sits third, among the product photos */
 const box=p.pack[0],shots=[...p.gal.slice(0,2),box,...p.gal.slice(2)];
 const gal=`<section class="gal ${S.band}" data-n aria-label="Gallery">${E()}<div class="rail" tabindex="0">${shots.map((n,i)=>`<figure>${pic(n,'(max-width:760px) 82vw,60vw',`${label(s,n.startsWith('bag')?'bag-charm':k)}, ${n===box?'gift box':'view '+(i+1)}`)}</figure>`).join('')}</div><div class="ctl"><span aria-live="polite">1 of ${shots.length}</span><div><button class="pv" disabled>Previous</button><button class="nx">Next</button></div></div></section>`;
 const low=`<section class="low ${A}${k==='perfume'?' tall':''}" data-n>${pic(p.low[0],'100vw',p.low[1],{})}<p>${p.low[1]}</p></section>`;
 const pack=`<section class="pack ${A}${p.pack[0]==='hcPackU'?' slim':k==='candle'?' mid':''}" data-n>${E()}<div class="grid"><div class="tx"><h2 data-t>${p.pack[1]}</h2><p>${p.pack[2]}</p></div><div class="fr">${frame(p.pack[0],'(max-width:760px) 100vw,58vw',`${label(s,k)} packaging`)}</div></div></section>`;
 return hero+intro+gal+ember(s,k)+low+pack+four+cross(s,k)}
function collection(s){
 const S=SERIES[s],O=SERIES[S.other];
 return`<section class="chead ${s}" data-n="light">${back('home')}${duo('setTop'+s,'setTopM'+s,`${S.name}: the closed and open collector's box with all four products, surrounded by its notes`,{eager:1})}<div class="tx"><h1><span>${S.a}</span> <span>${S.b}</span></h1><p>${S.chapter}</p></div></section>`
 +garden(s)
 +`<section class="works ${s==='U'?'w1':'w2'} ${S.band} grid" data-n>${Object.keys(KIND).map(k=>`<article class="work"><a href="#${slug(s,k)}">${frame(s==='A'&&k==='perfume'?'pfAscene':P[s][k].open?'setWide'+s:P[s][k].card,'(max-width:760px) 100vw,60vw',label(s,k),{p:!P[s][k].open})}<h3>${KIND[k]}</h3></a><p class="small">${P[s][k].line}</p><div class="do"><a class="go" href="#${slug(s,k)}">View details</a>${add(s,k)}</div></article>`).join('')}</section>`
 +`<a class="cross" href="#${O.pre}"><section class="${O.cls}" data-n><div class="in"><b>${O.name}</b><span class="go">Enter the other chapter</span></div></section></a>`}
const story=()=>$('#t-story').innerHTML;

/* ---------- behaviour inside a page ---------- */
function gallery(root){$$('.gal',root).forEach(g=>{const r=$('.rail',g),f=$$('figure',r),o=$('.ctl span',g),[pv,nx]=$$('.ctl button',g);let i=0;
 const set=()=>{const L=r.getBoundingClientRect().left,pad=parseFloat(getComputedStyle(r).paddingLeft);let d=1e9;i=0;f.forEach((e,j)=>{const x=Math.abs(e.getBoundingClientRect().left-L-pad);if(x<d){d=x;i=j}});if(r.scrollLeft+r.clientWidth>r.scrollWidth-6)i=f.length-1;o.textContent=`${i+1} of ${f.length}`;pv.disabled=i===0;nx.disabled=i===f.length-1};
 const go=n=>r.scrollTo({left:f[Math.max(0,Math.min(f.length-1,n))].offsetLeft-f[0].offsetLeft,behavior:still?'auto':'smooth'});
 r.addEventListener('scroll',set,{passive:true});pv.onclick=()=>go(i-1);nx.onclick=()=>go(i+1);
 r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}})})}
/* opening slider */
{const s=$('.slider'),sl=$$('.slide',s),n=sl.length;let i=0,t=null,hold=still;
 const go=(k,user)=>{const p=i;i=(k+n)%n;sl.forEach((e,j)=>{e.classList.toggle('on',j===i);e.classList.toggle('was',j===p&&p!==i);e.toggleAttribute('inert',j!==i)});$$('img[loading=lazy]',sl[(i+1)%n]).forEach(m=>m.loading='eager');s.dataset.n=sl[i].dataset.tone;home.hidden||scrollY<innerHeight*.5&&tint(s);if(user){hold=true;plan()}};
 const plan=()=>{clearInterval(t);if(!hold)t=setInterval(()=>{if(!home.hidden&&scrollY<innerHeight*.6&&!document.hidden)go(i+1)},5600)};
 $('.pv',s).onclick=()=>go(i-1,1);$('.nx',s).onclick=()=>go(i+1,1);
 
 let x0=null;s.addEventListener('pointerdown',e=>x0=e.clientX);s.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>50)go(i+(e.clientX<x0?1:-1),1);x0=null});
 s.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1,1);if(e.key==='ArrowLeft')go(i-1,1)});
 queueMicrotask(()=>{go(0);plan()})}

/* ---------- basket (a concept: it remembers, it never sells) ---------- */
const bag=$('.bag'),KEY='imaginary-garden-basket';let B={};try{B=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
for(const k in B){const[s,x]=k.split(':');if(!P[s]?.[x]||!(B[k]>0))delete B[k]}
let from=null;
const drawBag=()=>{const l=Object.entries(B),n=l.reduce((a,b)=>a+b[1],0);$$('.bagn').forEach(e=>{e.textContent=n;e.hidden=!n});try{localStorage.setItem(KEY,JSON.stringify(B))}catch{}
 $('.bag ul').innerHTML=l.length?l.map(([k,q])=>{const[s,x]=k.split(':');return`<li><a href="#${slug(s,x)}">${pic(P[s][x].card,'90px','',{})}</a><div><b>${SERIES[s].name}</b><span>${KIND[x]}</span><div class="q"><button data-q="${k}:-1" aria-label="One fewer ${label(s,x)}">−</button><span>${q}</span><button data-q="${k}:1" aria-label="One more ${label(s,x)}">+</button></div></div></li>`}).join(''):'<li class="none">Your basket is empty. Choose a flower to begin.</li>'};
/* while the menu or the basket is open, the page behind it cannot be reached by keyboard or screen reader */
const behind=o=>$$('body>.skip,body>.nav,body>main,body>.totop,body>.foot').forEach(e=>e.toggleAttribute('inert',o));
const openBag=o=>{if(o)from=document.activeElement;behind(o);bag.classList.toggle('open',o);bag.toggleAttribute('inert',!o);$('.shade').classList.toggle('open',o);lenis&&(o?lenis.stop():lenis.start());document.body.style.overflow=o?'hidden':'';o?$('.bag .x').focus({preventScroll:true}):from?.isConnected&&from.focus({preventScroll:true})};
document.addEventListener('click',e=>{const t=e.target;let b;
 if(b=t.closest('[data-add]')){e.preventDefault();B[b.dataset.add]=(B[b.dataset.add]||0)+1;drawBag();openBag(true);return}
 if(b=t.closest('[data-q]')){const i=b.dataset.q.lastIndexOf(':'),k=b.dataset.q.slice(0,i),lab=b.getAttribute('aria-label');B[k]=(B[k]||0)+ +b.dataset.q.slice(i+1);if(B[k]<1)delete B[k];drawBag();($$('.bag [data-q]').find(x=>x.getAttribute('aria-label')===lab)||$('.bag .x')).focus();return}
 if(t.closest('.bago')){openBag(true);return}if(t.closest('.bag .x,.shade')){openBag(false);return}
 if(b=t.closest('.back')){if(trail>0)history.back();else location.hash=b.dataset.back||'home';return}
 if(t.closest('.totop')){e.preventDefault();jump(0);return}
 const a=t.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();route()}});

/* ---------- motion ---------- */
let lenis=null,ctx=null;
if(!still&&matchMedia('(pointer:fine)').matches&&window.Lenis){lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
drawBag();
const jump=(y,now)=>lenis?(lenis.resize(),lenis.scrollTo(y,{immediate:now,force:true,duration:1.5})):scrollTo({top:typeof y==='number'?y:y.getBoundingClientRect().top+scrollY,behavior:now||still?'auto':'smooth'});
const setF=(el,f)=>{const b=$('b',el);if(!b)return;f=Math.round(f);if(b._f===f)return;b._f=f;b.style.backgroundPosition=`${f%4/3*100}% ${Math.floor(f/4)/2*100}%`};
/* a flower arrives, unfolds, turns a little, and leaves */
function live(tl,el,at,o={}){const r=+el.dataset.rot,dx=o.dx??0,dy=o.dy??0,k={f:0},inn=o.inn??.4,hold=o.hold??.3,out=o.out??.3;
 gsap.set(el,{xPercent:-50,yPercent:-50});if(el.dataset.sp!=null)setF(el,0);
 tl.fromTo(el,{x:dx+'vw',y:dy+'vh',rotation:r-(dx<0?40:-40),scale:.5,opacity:0},{x:0,y:0,rotation:r,scale:1,opacity:1,duration:inn,ease:'power2.out'},at);
 if(el.dataset.sp!=null)tl.to(k,{f:11,duration:inn*1.05,ease:'none',onUpdate:()=>setF(el,k.f)},at+.02);
 tl.to(el,{rotation:r+(dx<0?9:-9),scale:1.05,duration:hold,ease:'none'},at+inn);
 if(out)tl.to(el,{x:dx*.8+'vw',y:-Math.abs(dy)*.4-6+'vh',rotation:r+(dx<0?34:-34),scale:.8,opacity:0,duration:out,ease:'power1.in'},at+inn+hold)}
/* two neighbours on the same ground get a hairline between them */
const rules=root=>{const l=[...$$('section',root),$('.totop'),$('.foot')];let last=null;l.forEach(e=>{e.classList.remove('rule');const c=getComputedStyle(e.matches('.chead,.dh,.strip,.both,.slider')?document.documentElement:e).backgroundColor,photo=e.matches('.chead,.dh,.strip,.both,.slider');if(!photo&&last===c)e.classList.add('rule');last=photo?null:c})};
/* the letter on the story page: notes drift in and out of the margins, each at its own size */
const drift=root=>$$('.tale',root).forEach((T,ti)=>{if($('.bot',T))return;const p0=$('p:not(.lead):not(.by)',T),R0=R(77+ti*31),q=phone(),H=T.offsetHeight,W=innerWidth,col=Math.min(W*.86,p0.offsetWidth),mar=Math.max(0,(W-col)/2-16),n=Math.max(4,Math.round(H/(q?170:92))),S=SERIES[T.dataset.s],l=S.notes.flatMap(x=>x[1]);let h='';
 for(let i=0;i<n;i++){const y=(i+R0(.1,.9))/n*H,nt=l[Math.floor(R0(0,l.length-.01))],L=(i+(R0(0,1)<.25))%2===0,big=Math.pow(R0(0,1),1.7),px=q?R0(34,96):Math.min(mar*.95,W*(.028+big*.145)),x=q?(L?R0(-7,-1):R0(101,107)):(L?R0(px*.35,Math.max(px*.36,mar-px*.5)):W-R0(px*.35,Math.max(px*.36,mar-px*.5)))/W*100;
  h+=bot(S,nt,x,y/H*100,1,{c:'drift',r:R0(-60,60)}).replace(/width:min\([^;"]*/,`width:${px.toFixed(0)}px`)}
 T.insertAdjacentHTML('beforeend',h)});
/* ---------- the suspended garden ----------
   Flowers of each perfume come down from the top of the window on threads, swing, turn a little and are drawn up again.
   Every movement belongs to the scroll position, so it runs backwards just as well. */
const HANG={U:['orchid1','chamomile','iris','orchid2','violet','pepper','spider'],A:['dark1','pepper','violet','dark2','iris'],X:['orchid1','dark1','chamomile','iris','dark2','pepper','violet','orchid2','blue','spider']};
const DEPTH=[{h:[27,36],blur:1.8,z:1,par:.5},{h:[42,56],blur:0,z:2,par:1},{h:[70,88],blur:3.2,z:3,par:1.7}];
const strand=(k,x,h,d,r)=>{const[w,H]=MAN['h-'+k],v=h*w/H;return`<s class="lift" style="z-index:${DEPTH[d].z}"><i class="hs d${d}" style="left:${x.toFixed(1)}%;height:${h.toFixed(1)}svh;width:${v.toFixed(1)}svh;margin-left:${(-v/2).toFixed(1)}svh;" data-d="${d}"><b style="--dur:${r(5.5,9).toFixed(1)}s;--del:${r(-9,0).toFixed(1)}s;--sw:${r(.8,2.1).toFixed(2)}deg"><img src="img/h-${k}-${h>40?1500:720}.webp" width="${w}" height="${H}" alt="" loading="lazy" decoding="async"${DEPTH[d].blur?` style="filter:blur(${DEPTH[d].blur}px)"`:''}></b></i></s>`};
/* a strand is drawn up whenever words or a button come into its column, and let down again once they have passed */
let ways=[];
const makeWay=(sec,win,el)=>{const w={sec,win,T:[],el:el.map(e=>({e,w:e.parentElement,l:0}))};const m=()=>{const t=sec.getBoundingClientRect().top,W=$('.stage',sec);const base=W?W.getBoundingClientRect().top:t;w.T=$$('h1,h2,h3,p,a,button,figcaption,li,svg',sec).filter(x=>!x.closest('.susp,.fall,.flt')).map(x=>{const g=document.createRange();g.selectNodeContents(x);const b=(x.matches('button,svg')?x:g).getBoundingClientRect();return[b.left-22,b.right+22,b.top-base,b.bottom-base]}).filter(b=>b[1]-b[0]>46);w.H=innerHeight;w.el.forEach(o=>{o.x=o.e.offsetLeft;o.W=o.e.offsetWidth;o.h=o.e.offsetHeight})};w.m=m;m();document.fonts.ready.then(m);ways.push(w)};
const way=()=>{ways=ways.filter(w=>w.sec.isConnected);for(const w of ways){const s=w.sec.getBoundingClientRect();if(s.bottom<0||s.top>w.H)continue;const v=w.win.getBoundingClientRect().top,off=w.sec.matches('.hang')?0:s.top-v;for(const o of w.el){const len=o.h*(1+(+gsap.getProperty(o.e,'yPercent')||0)/100);let av=1e5;for(const[a,b,c,d]of w.T)if(b>o.x&&a<o.x+o.W&&d+off>0)av=Math.min(av,c+off);const t=Math.min(0,av-34-len);o.l=t<o.l?t:Math.min(0,o.l+(t-o.l)*.09);const k=len>1?(len+o.l)/o.h:0;o.w.style.transform=`translate3d(0,${o.l.toFixed(1)}px,0)`;o.w.style.opacity=Math.max(0,Math.min(1,(k-.42)/.2)).toFixed(2)}}};
gsap.ticker.add(way);ScrollTrigger.addEventListener('refresh',()=>ways.forEach(w=>w.sec.isConnected&&w.m()));
/* one strand's whole life on a timeline */
const fallIn=(tl,e,at,inn,hold,out,rest,r)=>{const d=+e.dataset.d,sw=(r(0,1)<.5?-1:1)*r(3,7)/(1+d*.4),y0=-104,q=DEPTH[d].par;gsap.set(e,{yPercent:y0,rotation:sw,transformOrigin:'50% '+(-innerHeight*.7|0)+'px'});
 tl.to(e,{yPercent:rest,duration:inn,ease:'power2.out'},at).to(e,{rotation:-sw*.55,duration:inn*.6,ease:'sine.inOut'},at).to(e,{rotation:sw*.3,duration:hold*.5+inn*.4,ease:'sine.inOut'},at+inn*.6).to(e,{yPercent:rest+4*q,duration:hold,ease:'none'},at+inn).to(e,{rotation:-sw*.8,duration:hold*.5+out,ease:'sine.inOut'},at+inn+hold*.5);
 out&&tl.to(e,{yPercent:y0,duration:out,ease:'power2.in'},at+inn+hold).to(e,{opacity:0,duration:out*.5,ease:'none'},at+inn+hold+out*.5)};
function suspend(root){
 $$('.susp',root).forEach((c,ci)=>{const near=c.dataset.near!=null,S=HANG[c.dataset.susp],r=R(311+ci*97),q=phone(),sec=c.parentElement,n=near?(q?3:6):Math.max(q?4:6,Math.round(sec.offsetHeight/innerHeight*(q?3:5)));let h='';const spec=[];
  for(let i=0;i<n;i++){const L=(i%2===0),d=near?(i%3===0?2:1):[1,0,1,2,0,1][i%6],D=DEPTH[d],hh=r(...D.h)*(q?.62:1),x=q?(near?[36,98,66][i]:L?r(-4,6):r(92,102)):d===2?(L?(near?10:r(-3,3)):r(97,103)):L?r(2,near?20:13):r(near?80:87,98);h+=strand(S[(i*3+ci)%S.length],x,hh,d,r);spec.push(near?-r(18,40):-r(0,12))}
  c.innerHTML=`<div class="win">${h}</div>`;const el=$$('.hs',c);makeWay(sec,c.firstChild,el);
  if(still){el.forEach((e,i)=>gsap.set(e,{yPercent:spec[i]}));return}
  if(near){const tl=gsap.timeline({scrollTrigger:{trigger:sec,start:'top top',end:'bottom 20%',scrub:.6}});el.forEach((e,i)=>{const d=+e.dataset.d;gsap.set(e,{transformOrigin:'50% '+(-innerHeight*.7|0)+'px'});gsap.fromTo($('b',e),{yPercent:-100},{yPercent:0,duration:2.2,delay:.25+i*.14,ease:'power3.out'});tl.fromTo(e,{yPercent:spec[i],rotation:r(-1,1)},{yPercent:-104,rotation:r(-7,7),duration:1/(DEPTH[d].par*.6+.5),ease:'power1.in'},0)});return}
  const tl=gsap.timeline({scrollTrigger:{trigger:sec,start:'top 75%',end:'bottom 25%',scrub:.7}});el.forEach((e,i)=>fallIn(tl,e,i/n*.72+r(0,.05),.16,.1+r(0,.08),.14,spec[i],r))});
 const h=$('.hang',root);if(!h)return;const ns=$('.ns',h),bs=$$('[data-h]',h),q=phone();let cur='';
 const to=k=>{if(k===cur)return;cur=k;h.classList.toggle('late',k==='A');h.dataset.n=k==='A'?'dark':'light';ns.textContent=SERIES[k].notes.flatMap(x=>x[1]).filter((x,i,a)=>a.indexOf(x)===i).join(', ');bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===k));const b=h.getBoundingClientRect();if(b.top<60&&b.bottom>60)tint(h,k==='A'?'dark':'light')};
 const sets=$$('.fall',h).map((c,ci)=>{const S=HANG[c.dataset.fall],r=R(911+ci*13),n=q?11:19;let H='';const spec=[];for(let i=0;i<n;i++){const x=(i+.5+r(-.3,.3))/n*104-2,mid=Math.min(1,Math.abs(x-50)/42),d=[1,0,1,0,2,1,0][(i*3+ci)%7],hh=r(...DEPTH[d].h)*(q?.7:1)*(d===2?.9:1),room=(q?44:48)+mid*34+r(-8,6);H+=strand(S[(i*2+(i>S.length?1:0)+ci)%S.length],x,hh,d,r);spec.push(Math.min(-1,(room-hh)/hh*100))}c.innerHTML=H;makeWay(h,c,$$('.hs',c));return[$$('.hs',c),spec,r]});
 to('U');bs.forEach(b=>b.onclick=()=>{const st=h.getBoundingClientRect().top+scrollY-innerHeight*.6,len=h.offsetHeight-innerHeight*.4;jump(st+len*(b.dataset.h==='U'?.42:.92))});
 if(still){sets[0][0].forEach((e,i)=>gsap.set(e,{yPercent:sets[0][1][i]}));$('[data-fall=A]',h).style.display='none';$('.pickp',h).style.display='none';return}
 const tl=gsap.timeline({scrollTrigger:{trigger:h,start:'top 60%',end:'bottom bottom',scrub:.7,onUpdate:t=>to(t.progress>.6?'A':'U')}});
 sets[0][0].forEach((e,i)=>fallIn(tl,e,.02+(i*7%19)/19*.12,.2,.2,.14,sets[0][1][i],sets[0][2]));
 sets[1][0].forEach((e,i)=>fallIn(tl,e,.56+(i*7%19)/19*.12,.2,.12,0,sets[1][1][i],sets[1][2]));
 if(matchMedia('(pointer:fine)').matches){const qx=$$('.hs b img',h).map((e,i)=>[gsap.quickTo(e,'x',{duration:1.1+i%5*.16,ease:'power3.out'}),gsap.quickTo(e,'rotation',{duration:1.3+i%4*.2,ease:'power3.out'}),DEPTH[+e.closest('.hs').dataset.d].par,e.closest('.hs')]);
  $('.stage',h).addEventListener('pointermove',ev=>{const m=ev.clientX/innerWidth-.5;qx.forEach(([x,ro,p,e])=>{const dx=(parseFloat(e.style.left)/100-.5)-m,near=Math.max(0,1-Math.abs(dx)*5);x(-m*26*p+Math.sign(dx||1)*near*38*p);ro(-Math.sign(dx||1)*near*5)})},{passive:true})}}
/* ---------- loose flower heads ----------
   A second garden, apart from the hanging one: single flowers without threads that drift through the empty parts of each section.
   Each has a depth, which sets its size, blur and speed; it opens, turns and closes as it crosses the window. */
const LOOSE={U:['orchid','chamomile','iris','spider','violet'],A:['dark','slipper','violet','iris'],X:['peony','dark','tulip','iris','slipper','orchid','blue','chamomile','spider','violet']};
const FAR=[{s:[48,84],b:1.6,t:36,o:.75},{s:[104,172],b:0,t:92,o:1},{s:[220,330],b:5,t:190,o:.9}];
let loose=[];
function afloat(root){loose=[];$$('.flt',root).forEach((c,ci)=>{const S=LOOSE[c.dataset.flt],r=R(1201+ci*71),q=phone(),sec=c.parentElement,hero=sec.matches('.shop'),n=hero?(q?4:7):Math.round(sec.offsetHeight/innerHeight*(q?4:5.5))+1;let h='';const it=[];
  for(let i=0;i<n;i++){const d=hero?[1,2,0,1,1,2,0][i]:[1,0,1,2,0,1,0][i%7],D=FAR[d],k=S[(i+ci*3)%S.length],[w,H]=MAN['f-'+k],W=r(...D.s)*(q?.6:1);h+=`<i class="loo" style="width:${W|0}px;z-index:${d+1}"><b style="--dur:${r(7,12).toFixed(1)}s;--del:${r(-12,0).toFixed(1)}s;--bx:${r(-9,9).toFixed(0)}px;--by:${r(-14,-6).toFixed(0)}px;--br:${r(-5,5).toFixed(1)}deg"><img src="img/f-${k}-${W>200?840:420}.webp" width="${w}" height="${H}" alt="" loading="lazy" decoding="async"${D.b?` style="filter:blur(${D.b}px)"`:''}></b></i>`;it.push({W,H:W*H/w,d,t:D.t*(q?.6:1),i})}
  c.innerHTML=h;const el=$$('.loo',c);
  /* find each one an empty place: never over words, buttons or drawings, and not on top of one another */
  const place=()=>{const b=sec.getBoundingClientRect(),q=R(77+ci),box=$$('h1,h2,h3,p,a,button,figcaption,li,svg',sec).filter(x=>!x.closest('.susp,.flt')).map(x=>{const g=document.createRange();g.selectNodeContents(x);const t=(x.matches('button,svg')?x:g).getBoundingClientRect();return[t.left-b.left,t.right-b.left,t.top-b.top,t.bottom-b.top]}),pic=hero?[]:$$('figure',sec).map(x=>{const t=x.getBoundingClientRect();return[t.left-b.left,t.right-b.left,t.top-b.top,t.bottom-b.top]}),set=[];
   it.forEach((o,i)=>{let best=null,bs=1e9;for(let k=0;k<90;k++){const x=-o.W*.35+q(0,1)*(b.width-o.W*.3),y=(i+q(-.4,1.4))/it.length*(b.height-o.H),m=o.t*.8+20,A=[x-18,x+o.W+18,y-m,y+o.H+m];if(box.some(B=>A[0]<B[1]&&A[1]>B[0]&&A[2]<B[3]&&A[3]>B[2]))continue;let s=0;for(const P of pic){const w=Math.min(x+o.W,P[1])-Math.max(x,P[0]),h=Math.min(y+o.H,P[3])-Math.max(y,P[2]);if(w>0&&h>0)s+=w*h/(o.W*o.H)}for(const P of set)s+=Math.max(0,1-Math.hypot(x+o.W/2-P[0],y+o.H/2-P[1])/((o.W+P[2])*.8));if(s<bs){bs=s;best=[x,y]}}
    const e=el[i];if(!best||bs>.62){e.style.display='none';return}e.style.display='';e.style.left=(best[0]/b.width*100).toFixed(2)+'%';e.style.top=best[1].toFixed(0)+'px';set.push([best[0]+o.W/2,best[1]+o.H/2,o.W]);o.y=best[1]})};
  place();const w0={w:innerWidth,h:sec.offsetHeight};loose.push(()=>{if(w0.w!==innerWidth||Math.abs(w0.h-sec.offsetHeight)>4){w0.w=innerWidth;w0.h=sec.offsetHeight;place()}});document.fonts.ready.then(place);
  if(still)return;
  el.forEach((e,i)=>{const o=it[i],D=FAR[o.d],a=r(-38,38),z=r(-34,34),m=hero?.8:1;
   const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:sec,start:()=>`top+=${o.y||0} ${hero?'140%':'98%'}`,end:()=>`top+=${(o.y||0)+o.H} 2%`,scrub:.5+o.d*.35,invalidateOnRefresh:true}});
   tl.fromTo(e,{y:o.t,rotation:a,rotationX:z,rotationY:-z},{y:-o.t,rotation:a+(i%2?1:-1)*r(50,110),rotationX:-z*.6,rotationY:z,duration:1},0).fromTo(e,{scale:.35,opacity:0},{scale:m,opacity:D.o,duration:.26,ease:'power2.out'},0).to(e,{scale:.45,opacity:0,duration:.24,ease:'power2.in'},.76)})})}
ScrollTrigger.addEventListener('refreshInit',()=>loose.forEach(f=>f()));
function motion(root){rules(root);drift(root);GARDEN.start(root);suspend(root);afloat(root);

 ctx&&ctx.revert();ctx=gsap.context(()=>{
  $$('[data-n]',root).forEach(e=>ScrollTrigger.create({trigger:e,start:'top 44px',end:'bottom 44px',onToggle:t=>t.isActive&&tint(e)}));
  const first=$('[data-n]',root);first&&tint(first);
  if(still){$$('.garden .bot',root).forEach(b=>b.style.top=(+b.parentElement.dataset.act*33+parseFloat(b.style.top)*.33)+'%');$$('.bot',root).forEach(b=>gsap.set(b,{xPercent:-50,yPercent:-50,rotation:+b.dataset.rot}));return}
  $$('[data-garden]',root).forEach(g=>{const tl=gsap.timeline({scrollTrigger:{trigger:g,start:'top 70%',end:'bottom bottom',scrub:.2}});
   $$('.act',g).forEach((a,i)=>{const li=$$('li',a),last=i===2,t=i*1.0;gsap.set([$('h3',a),...li],{opacity:0});
    tl.fromTo($('h3',a),{opacity:0},{opacity:1,duration:.1},t);li.forEach((l,j)=>tl.fromTo(l,{opacity:0,y:'4vh'},{opacity:1,y:0,duration:.14,ease:'power2.out'},t+.02+j*.035));
    $$(`[data-act="${i}"] .bot`,g).forEach((b,j)=>{const x=parseFloat(b.style.left),y=parseFloat(b.style.top);live(tl,b,t+j*.035,{dx:x<45?-22:x>55?22:6,dy:y<25?-12:y>75?18:4,inn:.26,hold:last?.5:.42-j*.02,out:last?0:.2})});
    if(!last)tl.to([$('h3',a),...li],{opacity:0,y:'-3vh',duration:.12,stagger:.01,ease:'power1.in'},t+.82)})});
  $$('.enter',root).forEach(g=>{const im=$('.view',g),k={t:0},set=()=>{const m=1-k.t,ph=phone();im.style.clipPath=`inset(${(ph?20:13)*m}% ${(ph?26:40.4)*m}% ${(ph?22:12)*m}%)`;im.firstElementChild.style.transform=`scale(${1.0+.16*m})`};set();
   gsap.timeline({scrollTrigger:{trigger:g,start:'top 15%',end:'bottom bottom',scrub:.2,onUpdate:t=>tint(g,t.progress>.72&&g.matches('.dark')?'dark':g.dataset.n)}}).to(k,{t:1,duration:.72,ease:'power1.inOut',onUpdate:set},0).fromTo($$('.say',g),{opacity:1},{opacity:0,duration:.2},.08).fromTo($('.lab',g),{opacity:0,y:30},{opacity:1,y:0,duration:.18},.72).to({},{duration:.1})});
  $$('[data-tier]',root).forEach(t=>{const tl=gsap.timeline({scrollTrigger:{trigger:t,start:'top 92%',end:'bottom 6%',scrub:.35}});$$('.bot',t).forEach((b,j)=>live(tl,b,j*.022,{dx:phone()?0:(j%2?12:-9),dy:8,inn:.26,hold:.42,out:.18}));$$('li',t).forEach((l,j)=>tl.fromTo(l,{opacity:0,y:'4vh'},{opacity:1,y:0,duration:.14},.03+j*.02))});
  $$('.bot.drift',root).forEach((b,i)=>{const L=parseFloat(b.style.left)<50;live(gsap.timeline({scrollTrigger:{trigger:b,start:`top ${98-i%4*5}%`,end:`bottom ${2+i%3*7}%`,scrub:.4+i%3*.3}}),b,0,{dx:L?-9:9,dy:5+i%3*5,inn:.3,hold:.34,out:.32})});
  $$('.bot.edge',root).forEach(b=>{const L=parseFloat(b.style.left)<50;live(gsap.timeline({scrollTrigger:{trigger:b,start:'top 96%',end:'bottom 6%',scrub:.5}}),b,0,{dx:L?-10:10,dy:6,inn:.34,hold:.34,out:.3})});
  $$('.cross',root).forEach(c=>$$('.bot',c).forEach((b,i)=>live(gsap.timeline({scrollTrigger:{trigger:c,start:'top 96%',end:'top 20%',scrub:.6}}),b,(i%5)*.05,{dx:parseFloat(b.style.left)<50?-8:8,dy:10,inn:.5,hold:.2,out:0})));
  $$('[data-p]',root).forEach(e=>gsap.fromTo(e,{yPercent:0},{yPercent:-9.5,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  $$('[data-r]',root).forEach(e=>gsap.from(e,{clipPath:'inset(14% 9% 14% 9%)',opacity:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%',once:true}}));
  $$('[data-t]',root).forEach(e=>gsap.from(e,{y:40,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%',once:true}}));
  $$('.stages figure',root).forEach((e,i)=>gsap.from(e,{y:50,opacity:0,duration:1.1,delay:i*.1,ease:'power3.out',scrollTrigger:{trigger:e.parentElement,start:'top 84%',once:true}}));
  const lo=$$('.low img',root);lo.forEach(e=>gsap.fromTo(e,{scale:1.08},{scale:1,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
 },root);
 if(root===home)bloom()}
gsap.fromTo('.foot .eng',{rotation:-9,yPercent:9},{rotation:5,yPercent:-5,ease:'none',scrollTrigger:still?undefined:{trigger:'.foot',start:'top bottom',end:'bottom bottom',scrub:.8}});

/* the bloom: 44 frames, the sculpted pink cap opening into the burgundy one */
const seq=[];let bl=null,asked=false;
function bloom(){
 const c=$('.bloom canvas'),g=c.getContext('2d'),n=44,s={i:0};
 const draw=()=>{let i=Math.round(s.i),im=seq[i];for(let d=1;(!im||!im.naturalWidth)&&d<n;d++)im=seq[i-d]?.naturalWidth?seq[i-d]:seq[i+d];if(im?.naturalWidth){g.clearRect(0,0,820,820);g.drawImage(im,0,0)}};
 if(!asked){asked=true;fetch('js/bloom.json').then(r=>r.json()).then(l=>l.forEach((u,i)=>{const im=new Image();im.onload=()=>c._draw();im.src=u;seq[i]=im}))}
 c._draw=draw;draw();bl&&bl.revert();
 const bots=$$('.bloom .bot');bl=gsap.context(()=>{
  if(still){s.i=43;draw();bots.forEach(b=>b.dataset.w==='U'?b.remove():gsap.set(b,{xPercent:-50,yPercent:-50,rotation:+b.dataset.rot}));return}
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.bloom',start:'top 45%',end:'bottom bottom',scrub:.2,onUpdate:t=>t.progress>.2&&t.progress<1&&tint($('.bloom'),t.progress>.56?'dark':'light')}});
  tl.fromTo(s,{i:0},{i:43,duration:.72,onUpdate:draw},.12).fromTo(c,{scale:.9},{scale:1.06,duration:1},0)
   .fromTo('.bloom .stage',{backgroundColor:'#F5F1E8'},{backgroundColor:'#D8A5AD',duration:.34},.1).to('.bloom .stage',{backgroundColor:'#651D32',duration:.26},.5)
   .fromTo('.bloom .p1',{opacity:1},{opacity:0,y:-50,duration:.14},.32).fromTo('.bloom .p2',{opacity:0,y:50},{opacity:1,y:0,duration:.16},.6);
  bots.forEach((b,i)=>{const late=b.dataset.w==='A',L=parseFloat(b.style.left)<50;live(tl,b,(late?.52:.1)+(i%4)*.03,{dx:L?-14:14,dy:8,inn:.2,hold:late?.2:.14,out:late?0:.14})})},home)}

/* ---------- navigation ---------- */
function tint(e,mode){const d=mode||e.dataset.n||(e.matches('.dark,.burg')?'dark':'light');nav.style.setProperty('--nf',d==='dark'?'var(--ivory)':'var(--plum)');nav.style.setProperty('--nb',e.matches('.dark')?'#32141F':e.matches('.burg')||d==='dark'?'#651D32':e.matches('.blush')?'#D8A5AD':'#F5F1E8')}
let ly=0;const topmost=()=>nav.classList.toggle('top',!home.hidden&&scrollY<innerHeight*.5);
addEventListener('scroll',()=>{topmost();const y=scrollY,top=y<innerHeight*.5;if(Math.abs(y-ly)<6)return;nav.classList.toggle('away',y>ly&&!top);nav.classList.toggle('solid',!top&&y<ly);if(top)nav.classList.remove('solid');ly=y},{passive:true});
const burger=$('.burger'),shut=$('.menu .x');
const toggle=o=>{behind(o);menu.classList.toggle('open',o);menu.toggleAttribute('inert',!o);burger.setAttribute('aria-expanded',o);lenis&&(o?lenis.stop():lenis.start());document.body.style.overflow=o?'hidden':'';(o?shut:burger).focus({preventScroll:true})};
burger.onclick=()=>toggle(true);shut.onclick=()=>toggle(false);
addEventListener('keydown',e=>{if(e.key!=='Escape')return;menu.classList.contains('open')&&toggle(false);bag.classList.contains('open')&&openBag(false)});

/* ---------- changing page ---------- */
const veil=$('.veil'),vp=$('.veil path');
const D={a:'M0 100 L100 100 L100 100 Q50 100 0 100 Z',b:'M0 100 L100 100 L100 46 Q50 -8 0 46 Z',c:'M0 100 L100 100 L100 0 Q50 0 0 0 Z',d:'M0 0 L100 0 L100 0 Q50 0 0 0 Z',e:'M0 0 L100 0 L100 100 Q50 100 0 100 Z',f:'M0 0 L100 0 L100 40 Q50 100 0 40 Z'};
const num=s=>s.match(/-?\d+/g).map(Number),tmpl=D.a.split(/-?\d+/);
const morph=(tl,a,b,d,ease)=>{const A=num(a),Z=num(b),k={t:0};tl.to(k,{t:1,duration:d,ease,onUpdate:()=>{let s='';tmpl.forEach((x,i)=>s+=x+(i<A.length?(A[i]+(Z[i]-A[i])*k.t).toFixed(2):''));vp.setAttribute('d',s)}})};
let cur=null,busy=false,trail=-1,seen={};
function show(id){
 const r=ROUTE[id];if(cur!==null)seen[cur]=scrollY;
 if(r){page.innerHTML=r[0]==='c'?collection(r[1]):r[0]==='s'?story():r[0]==='v'?$('#t-store').innerHTML:product(r[1],r[2]);page.hidden=false;home.hidden=true;document.title=r[0]==='c'?SERIES[r[1]].name:r[0]==='s'?'The Story':r[0]==='v'?'Pop-up Store':label(r[1],r[2]);gallery(page);cur=id;motion(page)}
 else{GARDEN.clear();page.hidden=true;page.innerHTML='';home.hidden=false;document.title='The Imaginary Garden';cur='home';motion(home)}
 ScrollTrigger.refresh();const t=!r&&id&&id!=='home'&&document.getElementById(id);jump(t||(popped?seen[cur]||0:0),true);popped=false;trail++;
 ly=scrollY;topmost();nav.classList.remove('away','solid');ScrollTrigger.refresh();
 if(r&&!still){const h=$$('.dh h1 span:not(.sr),.chead h1 span',page);h.length&&gsap.from(h,{y:70,opacity:0,duration:1.3,stagger:.1,ease:'power3.out',delay:.2})}}
let popped=false;addEventListener('popstate',()=>{popped=true;setTimeout(()=>{popped=popped&&busy},1500)});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))setTimeout(()=>popped=false,0)},true);
function route(){
 if(menu.classList.contains('open'))toggle(false);if(bag.classList.contains('open'))openBag(false);
 const id=decodeURIComponent(location.hash.slice(1)),r=ROUTE[id];
 if(!r&&cur==='home'){if(id)jump((id!=='home'&&document.getElementById(id))||0);return}
 if(busy)return;if(cur===id){jump(0);return}
 if(still||cur===null){show(id);return}
 busy=true;const s=r&&(r[1]||'');vp.setAttribute('fill',!r||r[0]==='s'||r[0]==='v'?'#F5F1E8':s==='U'?'#D8A5AD':'#651D32');veil.style.visibility='visible';lenis&&lenis.stop();
 const tl=gsap.timeline({onComplete(){veil.style.visibility='hidden';busy=false;const now=decodeURIComponent(location.hash.slice(1));if(now!==id&&(ROUTE[now]||ROUTE[id]))route()}});
 morph(tl,D.a,D.b,.4,'power2.in');morph(tl,D.b,D.c,.3,'power2.out');tl.add(()=>{lenis&&lenis.start();show(id);r&&page.focus({preventScroll:true})});tl.to({},{duration:.15});morph(tl,D.e,D.f,.4,'power2.in');morph(tl,D.f,D.d,.35,'power2.out')}
addEventListener('hashchange',route);

/* ---------- start ---------- */
$('.all').insertAdjacentHTML('beforeend',['collectors-set','perfume','hand-cream','candle','bag-charm'].map(k=>['U','A'].map(s=>`<article class="it ${k}"><a href="#${slug(s,k)}">${frame(k==='hand-cream'?(s==='U'?'hcUw':'hcAw'):P[s][k].card,'(max-width:760px) 100vw,50vw',label(s,k))}<h3>${SERIES[s].name}</h3></a><div class="do"><p>${KIND[k]}</p><a class="go" href="#${slug(s,k)}">View details</a></div></article>`).join('')).join(''));
$('.menu .two').innerHTML=['U','A'].map(s=>`<div><h3><a href="#${SERIES[s].pre}">${SERIES[s].name}</a></h3>${Object.keys(KIND).map(k=>`<a href="#${slug(s,k)}">${KIND[k]}</a>`).join('')}</div>`).join('');
$('.foot details ul').innerHTML=CREDITS.map(([n,f,a,l])=>`<li>${n}: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g,'_'))}">${a}</a>, ${l}</li>`).join('');
route();if(cur===null)show('');
addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());
let iw=innerWidth;addEventListener('resize',()=>{if((iw<=760)!==(innerWidth<=760)){iw=innerWidth;const p=cur;cur=null;trail--;show(p)}});
}
