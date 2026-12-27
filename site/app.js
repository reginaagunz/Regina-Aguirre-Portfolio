const S=window.SITE,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const app=$('#app'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,G=!calm&&window.gsap;
const img=(n,a='')=>`<img src="img/${n}.${/^(mono|orbit|spark|word)$/.test(n)?'png':'webp'}" alt="${a}" loading="lazy">`;
let homeY=0,current='home',filter='All';
if(G)gsap.registerPlugin(ScrollTrigger);
history.scrollRestoration='manual';

function home(){
const C=S.contact,links=[C.email&&`<a href="mailto:${C.email}">Email me</a>`,C.linkedin&&`<a href="${C.linkedin}">LinkedIn</a>`,C.instagram&&`<a href="${C.instagram}">Instagram</a>`,C.cv&&`<a href="${C.cv}" download>Download CV</a>`].filter(Boolean).join('');
return `<section class="hero" id="home"><div class="photo">${img('portrait','Portrait of Regina Aguirre')}</div>
<h1><span>Good ideas.</span><span class="serif">better questions.</span></h1><h3>Regina Aguirre</h3><p>A creative portfolio in strategy, marketing and digital innovation, somewhere between fashion, business and technology. Scroll to look inside.</p></section>
<div class="marquee" aria-hidden="true"><div>${'fashion ✦ strategy ✦ culture ✦ business ✦ technology ✦ '.repeat(6)}</div></div>
<div class="strip" aria-hidden="true"><div>${['gs4','sw1','lab1','gy1','otr1','sw13','gs6','je1','ps1'].map(n=>img(n)).join('').repeat(2)}</div></div>
<section class="mind" id="mind"><div><h2>Inside my mind</h2>${img('bw','Black and white portrait of Regina')}</div><div>
<p>I’m Regina. I usually start with a question, and I’m happiest when it turns into something you can see, open or try.</p>
<p>Fashion shows me how people express themselves. Marketing asks what they understand. Business asks whether it can last, and technology lets me test it. I like working where those questions overlap.</p>
<p>So I build from the ground up: developing concepts, learning on my own, listening to other perspectives and refining the details. How something looks matters, and so does how it works, what it says and why it should exist.</p></div>
<ol class="steps">${[['Observe','with empathy'],['Question','the obvious answer'],['Connect','across disciplines'],['Create','something tangible'],['Refine','with intuition and reason']].map(([a,b])=>`<li>${a}<small>${b}</small></li>`).join('')}</ol></section>
<section id="works"><h2>Selected works</h2><div class="filters">${['All','Strategy','Fashion','Design','Digital','Business'].map(f=>`<button aria-pressed="${f==filter}" data-f="${f}">${f}</button>`).join('')}</div>
${S.projects.map(p=>`<a class="work" href="#work/${p.id}" data-c="${p.cat}" style="background:${p.bg};color:${p.fg}"><figure>${img(p.cover,p.title+' preview')}</figure><div><h3>${p.title}</h3><p class="serif">${p.type}</p><p>${p.status}</p></div></a>`).join('')}</section>
<section class="xp" id="experience"><h2>Professional experience</h2><h3>JE Aguirre Consultores</h3><p>Digital Marketing, Creative & Business Strategy. December 2025 to present.</p><ul><li>Digital marketing and business communication initiatives</li><li>Website design and development</li><li>Commercial presentations and financial proposals</li><li>Branded communication materials</li><li>Strategic business initiatives</li><li>AI-assisted tools and proposal automation</li></ul><a href="#work/je-aguirre">See the consultancy case</a><br><a href="#work/proposal-studio">See Proposal Studio</a></section>
<section class="edu" id="education"><h2>Education</h2><h3>Prepa Anáhuac, Mexico</h3><p>High School Education, 2023 to 2026. Area III: Social Sciences, a base for my interest in business, marketing, finance and strategy.</p><p>Spanish (native), English (advanced, C1), French (beginner, A2).</p>
<h2 style="margin-top:2em">Certifications</h2><div class="certs">${S.certs.map(([n,d,i])=>`<button data-zoom="img/${i}.webp">${img(i,n)}<b>${n}</b><br>${d}</button>`).join('')}</div></section>
<section class="kit" id="toolkit"><h2>My creative toolkit</h2><div class="tabs">${Object.keys(S.skills).map((k,i)=>`<button data-k="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div><div class="cloud" aria-live="polite"></div></section>
${S.playground.length?`<section id="playground"><h2>The playground</h2><p>Drag things around, or <button id="shuffle">shuffle the desk</button></p><div class="desk">${S.playground.map(x=>`<div>${x.img?img(x.img,'Regina Aguirre'):x.text}</div>`).join('')}</div></section>`:''}
<section class="end" id="contact"><h1>Let’s make something.</h1><p>Always curious about what’s next. Open to creative collaborations in fashion marketing, creative strategy, brand, social media, digital innovation and entrepreneurial projects.</p><p style="margin-top:2rem">${links}</p></section>`}

function project(i){const p=S.projects[i],n=S.projects.length,a=S.projects[(i+n-1)%n],b=S.projects[(i+1)%n];
return `<article class="case" style="--c:${p.bg};--f:${p.fg}"><section><a href="#works">Back to all work</a><h1>${p.title}</h1><p class="serif" style="font-size:1.8rem">${p.type}</p>
<div class="meta">${[['Status',p.status],['My role',p.role],['Year',p.year],['Tools',p.tools],['Disciplines',p.cat.join(', ')]].filter(x=>x[1]).map(([k,v])=>`<div><b>${k}</b><br>${v}</div>`).join('')}</div>
${p.story.map(([h,t])=>`<div class="chapter"><h3>${h}</h3><p>${t}</p></div>`).join('')}
<h3>${p.gallery.length>3?'The full deck':'Gallery'}</h3><p>${p.gallery.length} images. Swipe, or use the arrows.</p><button data-step="-1" aria-label="Previous image">←</button> <button data-step="1" aria-label="Next image">→</button><div class="rail" tabindex="0" aria-label="Gallery, scroll sideways">${p.gallery.map(g=>`<button data-zoom="img/${g}.webp">${img(g,p.title+' visual')}</button>`).join('')}</div>
${p.link?`<p><a href="${p.link}" target="_blank" rel="noopener">Visit the live site</a></p>`:''}
<div class="pager"><a href="#work/${a.id}">Previous: ${a.title}</a><a href="#work/${b.id}">Next: ${b.title}</a></div></section></article>`}

function motion(){if(!G)return;wild();
 $$('h2,.chapter h3').forEach(h=>gsap.from(h,{clipPath:'inset(0 100% 0 0)',x:-40,duration:.9,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
 $$('.work figure,.rail').forEach(f=>gsap.from(f,{clipPath:'inset(100% 0 0 0)',duration:1,ease:'expo.out',scrollTrigger:{trigger:f,start:'top 85%'}}));
 $$('.steps li').forEach((l,i)=>gsap.from(l,{xPercent:i%2?25:-25,scrollTrigger:{trigger:l,start:'top bottom',end:'top 55%',scrub:1}}));
 if($('.hero')){const t={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};gsap.to('.hero .photo',{y:160,rotate:-6,scrollTrigger:t});gsap.to('.hero h1 span:first-child',{x:-90,scrollTrigger:t});gsap.to('.hero .serif',{x:90,scrollTrigger:t})}
}
function cloud(k){const c=$('.cloud');c.innerHTML=S.skills[k].map(s=>`<span>${s}</span>`).join(' ');if(G)gsap.from(c.children,{y:40,rotate:8,opacity:0,stagger:.05,ease:'back.out(2)'})}
function applyFilter(){$$('.work').forEach(w=>w.hidden=filter!='All'&&!w.dataset.c.includes(filter));$$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==filter));window.ScrollTrigger&&ScrollTrigger.refresh()}

function render(){const h=location.hash.slice(1)||'home',i=S.projects.findIndex(p=>'work/'+p.id==h),page=i<0?'home':h;
 if(current=='home'&&page!='home')homeY=scrollY;
 if(page!=current||!app.innerHTML){window.ScrollTrigger&&ScrollTrigger.getAll().forEach(t=>t.kill());
  app.innerHTML=i<0?home():project(i);current=page;document.title=(i<0?'Portfolio':S.projects[i].title)+' | Regina Aguirre';
  if(i<0){applyFilter();cloud(Object.keys(S.skills)[0]);drag()}motion();
  if(i<0&&h=='works'&&homeY)scrollTo({top:homeY,behavior:'instant'});else if(i<0&&h!='home')$('#'+CSS.escape(h))?.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'})}
 else $('#'+CSS.escape(h))?.scrollIntoView();
 menu(false)}
function go(){const id=location.hash.slice(6),p=location.hash.startsWith('#work/')&&S.projects.find(x=>x.id==id);
 if(!G||!p)return render();const w=$('#wipe');w.style.background=p.bg;
 gsap.timeline().fromTo(w,{clipPath:'circle(0% at 50% 60%)'},{clipPath:'circle(120% at 50% 60%)',duration:.45,ease:'power3.in'}).add(render).to(w,{clipPath:'circle(0% at 90% 0%)',duration:.45,ease:'power3.out'})}
addEventListener('hashchange',go);

function menu(open){$('#menu').hidden=!open;$('#menuBtn').textContent=open?'Close':'Menu';$('#menuBtn').setAttribute('aria-expanded',open);app.inert=open;if(open&&G)gsap.fromTo('#menu',{clipPath:'circle(0% at 90% 5%)'},{clipPath:'circle(150% at 90% 5%)',duration:.7,ease:'expo.inOut'});if(open&&G)gsap.from('#menu a',{y:60,opacity:0,stagger:.05})}
$('#menu').innerHTML=[['home','Home'],['mind','Inside my mind'],['works','Selected works'],['experience','Experience'],['education','Education & certifications'],['toolkit','Toolkit'],['playground','Playground'],['contact','Contact']].map(([a,b])=>`<a href="#${a}">${b}</a>`).join('');
$('#menuBtn').onclick=()=>menu($('#menu').hidden);
addEventListener('keydown',e=>e.key=='Escape'&&menu(false));
addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;
 if(t.dataset.step)$('.rail').scrollBy({left:t.dataset.step*$('.rail').clientWidth*.8,behavior:'smooth'});
 if(t.dataset.f){filter=t.dataset.f;applyFilter()}
 if(t.dataset.k){$$('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b==t));cloud(t.dataset.k)}
 if(t.dataset.zoom){$('#box img').src=t.dataset.zoom;$('#box img').alt=$('img',t).alt;$('#box').showModal()}
 if(t.closest('#box'))$('#box').close();
 if(t.id=='shuffle')$$('.desk>*').forEach(d=>{d.style.order=Math.random()*20|0;d.style.translate=`0 ${Math.random()*40-20}px`});
 if(t.hash&&t.hash==location.hash){menu(false);$(t.hash)?.scrollIntoView()}
});
function drag(){$$('.desk>*').forEach(d=>{let s,x=0,y=0;d.onpointerdown=e=>{s=[e.clientX-x,e.clientY-y];d.setPointerCapture(e.pointerId)};d.onpointermove=e=>{if(!s)return;x=e.clientX-s[0];y=e.clientY-s[1];d.style.translate=`${x}px ${y}px`};d.onpointerup=d.onpointercancel=()=>s=null})}
addEventListener('scroll',()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight||1)*100+'%',{passive:true});
addEventListener('pointermove',e=>{$('#cursor').style.translate=`${e.clientX+8}px ${e.clientY+8}px`;const b=e.target.closest?.('.filters button,.tabs button,#menuBtn');if(b&&G)gsap.to(b,{x:(e.offsetX-b.offsetWidth/2)*.2,y:(e.offsetY-b.offsetHeight/2)*.3,onComplete:()=>gsap.to(b,{x:0,y:0})})});

/* Intro: monogram, orbit, sparkle, wordmark, then the logo flies into the header. Once per visitor. */
function intro(){
 if(!G)return;const el=$('#intro');el.hidden=false;
 const done=()=>{el.hidden=true;};
 const logo=$('.logo',el),to=$('header .logo');
 const tl=gsap.timeline({onComplete:done})
 .fromTo('#intro .mono',{clipPath:'inset(100% 0 0 0)',y:40,scale:1.12},{clipPath:'inset(0% 0 0 0)',y:0,scale:1,duration:.65,ease:'expo.out'})
 .fromTo('#intro .orbit',{'--a':'0deg'},{'--a':'360deg',duration:.7,ease:'power2.inOut'},.35)
 .fromTo('#intro .spark',{scale:0,rotate:-160},{scale:1,rotate:0,duration:.45,ease:'back.out(3)'},.95)
 .fromTo('#intro .word',{clipPath:'inset(0 50% 0 50%)'},{clipPath:'inset(0 0% 0 0%)',duration:.45},1.1)
 .add('exit',1.95)
 .to(['#intro .word','#skip'],{opacity:0,duration:.2},'exit')
 .to(logo,{x:()=>to.getBoundingClientRect().left-logo.getBoundingClientRect().left,y:()=>to.getBoundingClientRect().top-logo.getBoundingClientRect().top,scale:()=>to.offsetWidth/logo.offsetWidth,transformOrigin:'0 0',duration:.75,ease:'expo.inOut'},'exit')
 .to(el,{backgroundColor:'rgba(251,245,236,0)',duration:.45},'exit+=.3')
 ;if($('.hero'))tl.from('.hero h1 i',{yPercent:120,rotate:25,opacity:0,stagger:.025,duration:.7,ease:'back.out(2)'},'exit+=.3');
 $('#skip').onclick=()=>tl.progress(1)}

/* Extra motion layer */
function wild(){show();
 $$('.hero h1 span').forEach(s=>{s.setAttribute('aria-label',s.textContent);s.innerHTML=s.textContent.split(' ').map(w=>`<b aria-hidden="true">${[...w].map(c=>`<i>${c}</i>`).join('')}</b>`).join(' ')});
 $$('.hero h1 i').forEach(l=>l.onpointerenter=()=>gsap.fromTo(l,{y:-30,rotate:15},{y:0,rotate:0,ease:'elastic.out(1,.3)',duration:1}));
 $$('section').forEach((s,n)=>{for(let k=0;k<3;k++){const x=document.createElement('img');x.src=$('#cursor').src;x.className='star';x.alt='';x.style.cssText=`top:${12+k*33}%;${k%2?'left:2%':'right:3%'};width:${28+((n+k)%3)*22}px`;s.append(x);
  gsap.to(x,{rotate:360,duration:6+k*3,repeat:-1,ease:'none'});gsap.to(x,{y:k%2?-220:260,scrollTrigger:{trigger:s,start:'top bottom',end:'bottom top',scrub:1}})}});
 $$('.work').forEach((w,n)=>{gsap.from(w,{rotate:n%2?5:-5,scale:.85,transformOrigin:'50% 100%',scrollTrigger:{trigger:w,start:'top bottom',end:'top 45%',scrub:1}});
  gsap.from(w.querySelectorAll('h3,p'),{x:n%2?-120:120,opacity:0,stagger:.1,scrollTrigger:{trigger:w,start:'top 65%'}})});
 $$('.chapter').forEach((c,n)=>gsap.from(c.lastElementChild,{y:90,rotate:n%2?3:-3,opacity:0,duration:.9,ease:'back.out(1.6)',scrollTrigger:{trigger:c,start:'top 85%'}}));
 $$('.certs button,.desk>*').forEach((e,n)=>gsap.to(e,{y:'+=14',rotate:n%2?3:-3,duration:1.6+n%3*.4,yoyo:true,repeat:-1,ease:'sine.inOut'}));
 $$('.mind>div>img,.case h1').forEach(e=>gsap.from(e,{scale:1.3,rotate:-4,opacity:0,duration:1.1,ease:'expo.out'}));
 $$('.marquee,.strip').forEach((m,n)=>gsap.to(m,{xPercent:n%2?8:-8,scrollTrigger:{trigger:m,start:'top bottom',end:'bottom top',scrub:.5}}));
}
addEventListener('click',e=>{if(calm||!window.gsap)return;for(let k=0;k<8;k++){const x=$('#cursor').cloneNode();x.removeAttribute('id');x.className='burst';document.body.append(x);
 gsap.fromTo(x,{x:e.clientX,y:e.clientY,scale:.8},{x:e.clientX+Math.cos(k*.785)*90,y:e.clientY+Math.sin(k*.785)*90,scale:0,rotate:220,duration:.7,onComplete:()=>x.remove()})}});

/* Signature interactions: 3D orbit, speed bands, word reveal */
const TILES=['gs1','sw1','lab1','gy1','otr1','ps1','je1','sw13','gs6'],OWN=['good-spoon','too-cool-to-care','the-creative-lab','golden-years','off-the-record','proposal-studio','je-aguirre','too-cool-to-care','good-spoon'];
let tick,spin=0,vel=0,lastY=0,dragX=null,moved=0;
function show(){if(tick)gsap.ticker.remove(tick);if(!$('.hero'))return;
 $('.hero').insertAdjacentHTML('afterend',`<section class="orb"><h2>Step into <em>my orbit</em></h2><p>Drag to spin. Tap a world to enter it.</p><div class="stage"><div class="ring">${TILES.map((n,i)=>`<a href="#work/${OWN[i]}" style="--i:${i}" aria-label="Open project" draggable="false">${img(n)}</a>`).join('')}</div></div></section>`);
 const band=(w,c)=>`<div class="band ${c}" aria-hidden="true"><div>${(w+' ✦ ').repeat(8)}</div></div>`;
 $('#experience').insertAdjacentHTML('beforebegin',band('make it move','')+band('ask better questions','alt'));
 const ring=$('.ring'),bands=$$('.band>div');let off=0;
 $('.stage').onpointerdown=e=>{dragX=e.clientX;moved=0};
 $('.stage').onclick=e=>{if(moved>8)e.preventDefault()};
 tick=()=>{const d=scrollY-lastY;lastY=scrollY;vel+=(d-vel)*.1;spin+=.15+vel*.12;ring.style.transform=`translateZ(calc(var(--w) * -1.55)) rotateX(-4deg) rotateY(${spin}deg)`;
  off=(off+.04+Math.abs(vel)*.012)%25;bands.forEach((b,i)=>b.style.transform=`translateX(${i?off-25:-off}%) skewX(${Math.max(-18,Math.min(18,-vel*.5))}deg)`)};
 gsap.ticker.add(tick);
 $$('.mind p').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');gsap.fromTo(p.children,{opacity:.15,y:8},{opacity:1,y:0,stagger:.05,scrollTrigger:{trigger:p,start:'top 85%',end:'bottom 55%',scrub:true}})});
 $$('.xp,.edu,.kit,.end').forEach(s=>gsap.fromTo(s,{clipPath:'inset(0% 9% 0% 9% round 90px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',scrollTrigger:{trigger:s,start:'top bottom',end:'top 30%',scrub:true}}));
 finale();mind();eager();
 gsap.from('.end h1',{scale:.4,rotate:-12,transformOrigin:'0 100%',scrollTrigger:{trigger:'.end',start:'top 80%',end:'top 10%',scrub:1}});
}
addEventListener('pointerup',()=>dragX=null);addEventListener('pointercancel',()=>dragX=null);
addEventListener('pointermove',e=>{if(!G)return;
 if(dragX!==null){const d=e.clientX-dragX;dragX=e.clientX;spin+=d*.4;moved+=Math.abs(d)}
});

function finale(){const end=$('.end'),h=$('h1',end);
 h.setAttribute('aria-label',h.textContent);
 h.innerHTML=h.textContent.split(' ').map(w=>`<b aria-hidden="true">${[...w].map(c=>`<i><u>${c}</u></i>`).join('')}</b>`).join(' ');
 const mail=S.contact.email;
 end.insertAdjacentHTML('beforeend',`<a class="badge" href="mailto:${mail}" aria-label="Email Regina"><svg viewBox="0 0 200 200"><path id="c" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" fill="none"/><text><textPath href="#c" textLength="485">SAY HELLO ✦ LET’S TALK ✦ SAY HELLO ✦</textPath></text></svg><img src="img/spark.png" alt=""></a>
 <div class="rings" aria-hidden="true"><span></span><span></span><span></span></div><div class="rise" aria-hidden="true">${'<img src="img/spark.png" alt="">'.repeat(18)}</div>
 <div class="endband" aria-hidden="true"><div>${'new ideas ✦ collaborations ✦ opportunities ✦ '.repeat(8)}</div></div>`);
 gsap.from($$('i',h),{y:-220,rotate:()=>gsap.utils.random(-90,90),opacity:0,stagger:{each:.04,from:'random'},duration:1.1,ease:'bounce.out',scrollTrigger:{trigger:end,start:'top 60%',toggleActions:'play none none reset'}});
 gsap.to($$('u',h),{y:-16,rotate:5,duration:.7,stagger:{each:.07,repeat:-1,yoyo:true},ease:'sine.inOut'});
 $$('i',h).forEach(l=>l.onpointerenter=()=>gsap.fromTo(l,{scale:1.6,rotate:25},{scale:1,rotate:0,duration:1,ease:'elastic.out(1,.3)'}));
 $$('.rise img',end).forEach(s=>{gsap.set(s,{left:gsap.utils.random(0,95)+'%',width:gsap.utils.random(12,42)});gsap.fromTo(s,{y:0},{y:()=>-end.offsetHeight-60,rotate:360,duration:gsap.utils.random(5,11),delay:-gsap.utils.random(0,11),repeat:-1,ease:'none'})});
}

function mind(){const m=$('.mind'),pic=$('.mind>div>img');if(!pic)return;
 const face=document.createElement('div');face.className='face';pic.before(face);face.append(pic);
 face.insertAdjacentHTML('beforeend','<span></span><span></span>');
 $('.steps').insertAdjacentHTML('beforebegin',`<div class="chips">${['Curiosity','Creativity','Strategy','Empathy','Initiative','Communication','Adaptability','Collaboration','Problem-solving','Attention to detail'].map(w=>`<span>✦ ${w}</span>`).join('')}</div>`);
 const chips=$$('.chips span');
 gsap.from(chips,{y:-160,scale:0,rotate:()=>gsap.utils.random(-120,120),stagger:{each:.07,from:'random'},duration:1,ease:'back.out(2)',scrollTrigger:{trigger:'.chips',start:'top 90%'}});
 chips.forEach((c,i)=>{gsap.to(c,{yPercent:i%2?45:-45,rotate:i%2?7:-7,duration:1.2+i%4*.3,repeat:-1,yoyo:true,ease:'sine.inOut'});c.onpointerenter=c.onclick=()=>gsap.fromTo(c,{scale:1.5},{scale:1,duration:1,ease:'elastic.out(1,.3)'})});
 gsap.fromTo(face,{rotate:-8,y:80},{rotate:5,y:-40,scrollTrigger:{trigger:m,start:'top bottom',end:'center top',scrub:1}});
 const h=$('h2',m);h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map(w=>`<b aria-hidden="true">${[...w].map(c=>`<i>${c}</i>`).join('')}</b>`).join(' ');
 gsap.to($$('i',h),{y:-14,color:'#3045ff',duration:.6,stagger:{each:.09,repeat:-1,yoyo:true},ease:'sine.inOut'});
}
/* Moving images must load up front (Safari can skip lazy ones) */
function eager(){$$('.strip img,.ring img').forEach(i=>{i.loading='eager';i.src=i.getAttribute('src')})}
render();intro();
