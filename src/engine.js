/* Behaviour layer: WebGL scene, smooth scroll, reveals, tilt, sphere, gallery, modal, cursor trail.
   React renders the markup (see App.jsx); this runs once after the first render. */
import { PERSON, PORTRAIT, PROJECTS } from './data.js';
import { esc, logo, EXT, genCover, cardCover, galCover } from './lib.js';

let started = false;
export function startEngine(){
if(started) return; started = true;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const lerp = (a,b,t) => a + (b-a)*t;
const html = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const COARSE = matchMedia('(pointer: coarse)').matches;
const G = window.gsap || null;
let lenis = null;

document.documentElement.style.setProperty('--pr', PORTRAIT.ratio);

/* delegated clicks on React-rendered lists */
$('#pgrid').addEventListener('click', e => { const c=e.target.closest('.pcard'); if(c) openModal(c.dataset.id, c); });
$('#pgrid').addEventListener('keydown', e => { if((e.key==='Enter'||e.key===' ') && e.target.classList.contains('pcard')){ e.preventDefault(); openModal(e.target.dataset.id, e.target); } });
$('#galList').addEventListener('click', e => { const b=e.target.closest('button'); if(b) openModal(b.dataset.id, b); });

/* ---------- toast + copy ---------- */
let toastT;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),1900); }
function fallbackCopy(text){ const ta=document.createElement('textarea'); ta.value=text; ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;opacity:0;top:0;left:0';
  document.body.appendChild(ta); ta.select(); let ok=false; try{ ok=document.execCommand('copy'); }catch(e){} ta.remove(); return ok; }
document.addEventListener('click', e => { const b=e.target.closest('[data-copy]'); if(!b) return; const v=b.dataset.copy, l=b.dataset.label;
  const done = () => toast(`Copied ${l}`); const fail = () => { if(fallbackCopy(v)) done(); else toast('Copy failed. Select the text instead.'); };
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, fail); else fail(); });

/* ---------- modal ---------- */
let lastFocus = null;
function openModal(id, opener){
  const p = PROJECTS.find(x=>x.id===id); if(!p) return; lastFocus = opener || document.activeElement;
  $('#mImg').onerror = function(){ __imgFail(this, p.id); }; $('#mImg').src = cardCover(p); $('#mImg').alt = `Cover for ${p.short}`;
  $('#mMeta').textContent = `${p.year} / ${p.kind} / ${p.cat}`; $('#mTitle').textContent = p.title; $('#mDesc').textContent = p.desc;
  $('#mFeats').innerHTML = p.feats.map(f=>`<li>${esc(f)}</li>`).join('');
  $('#mTech').innerHTML = p.tech.map(t=>`<li class="chip">${logo(t)}${esc(t)}</li>`).join('');
  $('#mActions').innerHTML = p.gh ? `<a class="btn btn--white" href="${esc(p.gh)}" target="_blank" rel="noopener">View on GitHub ${EXT}</a>` : '';
  $('#modal').hidden = false; document.body.classList.add('lock'); lenis && lenis.stop();
  $('#mCard').scrollTop = 0; $('.modal__close').focus();
  if(G && !RM){ G.fromTo('#mCard',{y:30,opacity:0,scale:.98},{y:0,opacity:1,scale:1,duration:.5,ease:'power3.out'}); G.fromTo('.modal__scrim',{opacity:0},{opacity:1,duration:.35}); }
}
function closeModal(){ if($('#modal').hidden) return; $('#modal').hidden = true; document.body.classList.remove('lock'); lenis && lenis.start(); if(lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true}); }
$('#modal').addEventListener('click', e => { if(e.target.closest('[data-close]')) closeModal(); });
function trap(e, root){ if(e.key!=='Tab') return; const f=$$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',root).filter(x=>x.offsetParent!==null||x===document.activeElement);
  if(!f.length) return; const a=f[0], z=f[f.length-1];
  if(e.shiftKey && document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && document.activeElement===z){ e.preventDefault(); a.focus(); }
  else if(!root.contains(document.activeElement)){ e.preventDefault(); a.focus(); } }

/* ---------- mobile menu ---------- */
const mm = $('#mmenu');
function openMenu(){ mm.hidden=false; $('#menuBtn').setAttribute('aria-expanded','true'); document.body.classList.add('lock'); lenis && lenis.stop(); $('#menuClose').focus();
  if(G && !RM) G.fromTo('#mmenu li',{y:40,opacity:0},{y:0,opacity:1,duration:.6,stagger:.05,ease:'power3.out'}); }
function closeMenu(){ if(mm.hidden) return; mm.hidden=true; $('#menuBtn').setAttribute('aria-expanded','false'); document.body.classList.remove('lock'); lenis && lenis.start(); $('#menuBtn').focus({preventScroll:true}); }
$('#menuBtn').addEventListener('click', openMenu); $('#menuClose').addEventListener('click', closeMenu);
document.addEventListener('keydown', e => {
  if(!$('#modal').hidden){ if(e.key==='Escape') closeModal(); else trap(e, $('#mCard')); return; }
  if(!mm.hidden){ if(e.key==='Escape') closeMenu(); else trap(e, mm); return; }
  galKeys(e);
});

/* ---------- smooth scroll + anchors ---------- */
if(window.Lenis && !RM){ try{ lenis = new Lenis({ duration:1.1, autoRaf:false }); }catch(e){ lenis=null; } }
function scrollToY(y, opts={}){ if(lenis) lenis.scrollTo(y, Object.assign({duration:RM?0:1.5, easing:t=>1-Math.pow(1-t,4)}, opts)); else window.scrollTo({top:y, behavior:RM?'auto':'smooth'}); }
document.addEventListener('click', e => { const a=e.target.closest('a[href^="#"]'); if(!a) return; const id=a.getAttribute('href').slice(1); const t=id?document.getElementById(id):null; if(!t) return;
  e.preventDefault(); const wasMenu = !mm.hidden; if(wasMenu) closeMenu();
  const y = t.getBoundingClientRect().top + window.scrollY; setTimeout(()=>scrollToY(y), wasMenu?60:0); });

/* ---------- sections, theme, nav ---------- */
const sections = $$('[data-theme]', document).filter(s => s.tagName!=='BODY');
const navLinks = $$('.nav__pill a'); let activeSec = '';
function moveHl(){ const a = navLinks.find(l=>l.classList.contains('on')); const hl=$('#navHl'); if(!a){ hl.style.width='0px'; return; } hl.style.width=a.offsetWidth+'px'; hl.style.transform=`translateX(${a.offsetLeft}px)`; }
addEventListener('resize', moveHl);

/* ---------- reveal ---------- */
function setupReveal(){
  const els = $$('[data-reveal]'); if(!G || RM) return;
  const vh = innerHeight; const hidden = els.filter(el => el.getBoundingClientRect().top > vh*.92);
  G.set(hidden, {opacity:0, y:38}); hidden.forEach(el => el.dataset.hid='1');
  const show = list => { list = list.filter(el=>el.dataset.hid==='1'); list.forEach(el=>delete el.dataset.hid); if(list.length) G.to(list,{opacity:1,y:0,duration:.95,ease:'power3.out',stagger:.07,clearProps:'opacity,transform'}); };
  const io = new IntersectionObserver(ents => { const vis = ents.filter(e=>e.isIntersecting).map(e=>e.target); vis.forEach(v=>io.unobserve(v)); show(vis); }, {threshold:.1, rootMargin:'0px 0px -6% 0px'});
  hidden.forEach(el=>io.observe(el));
  setInterval(()=>{ const h=innerHeight; show($$('[data-hid="1"]').filter(el=>{ const r=el.getBoundingClientRect(); return r.top<h && r.bottom>0; })); }, 1600);
  // new project cards after filtering are visible immediately
}

/* ---------- tilt ---------- */
function setupTilt(){ if(!G || !FINE || RM) return;
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => { const r=el.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      G.to(el,{rotationY:x*22,rotationX:-y*22,y:-4,transformPerspective:900,duration:.5,ease:'power2.out',overwrite:'auto'}); });
    el.addEventListener('mouseleave', () => G.to(el,{rotationY:0,rotationX:0,y:0,duration:.8,ease:'power3.out',overwrite:'auto'}));
  }); }

/* ---------- sphere ---------- */
const sphere = { el:$('#sphere'), items:$$('#sphereList li'), pts:[], visible:false, hover:false, ax:.0012, ay:.0022, tx:.0012, ty:.0022 };
(function(){ const n=sphere.items.length; const ga=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<n;i++){ const y=1-(i/(n-1))*2, r=Math.sqrt(1-y*y), t=ga*i; sphere.pts.push([Math.cos(t)*r, y, Math.sin(t)*r]); }
  new IntersectionObserver(e=>{ sphere.visible=e[0].isIntersecting; }).observe(sphere.el);
  sphere.el.addEventListener('mousemove', e => { if(!FINE) return; const r=sphere.el.getBoundingClientRect(); sphere.hover=true;
    sphere.ty = ((e.clientX-r.left)/r.width-.5)*.1; sphere.tx = -((e.clientY-r.top)/r.height-.5)*.1; });
  sphere.el.addEventListener('mouseleave', () => { sphere.hover=false; sphere.tx=.0012; sphere.ty=.0022; });
  layoutSphere(true);
})();
function layoutSphere(force){
  if(!force && (!sphere.visible || RM)) return;
  const w = sphere.el.clientWidth, R = w*.4;
  sphere.ax = lerp(sphere.ax, sphere.tx, .06); sphere.ay = lerp(sphere.ay, sphere.ty, .06);
  const cx=Math.cos(sphere.ax), sx=Math.sin(sphere.ax), cy=Math.cos(sphere.ay), sy=Math.sin(sphere.ay);
  sphere.pts.forEach((p,i) => {
    if(!force){ const [x,y,z]=p; const y1=y*cx-z*sx, z1=y*sx+z*cx; p[0]=x*cy+z1*sy; p[1]=y1; p[2]=-x*sy+z1*cy; }
    const d=(p[2]+1)/2, el=sphere.items[i];
    el.style.transform = `translate(-50%,-50%) translate3d(${(p[0]*R).toFixed(1)}px,${(-p[1]*R).toFixed(1)}px,0) scale(${(.7+.4*d).toFixed(3)})`;
    el.style.opacity = (.3+.7*d).toFixed(3); el.style.zIndex = Math.round(d*100);
  });
}

/* ---------- about words + journey ---------- */
const stmtWords = $$('#aboutStmt .sw');
function updateAbout(vh){ const r=$('#aboutStmt').getBoundingClientRect(); const p=clamp((vh*.9 - r.top)/(vh*.45 + r.height*.5),0,1); const k=Math.ceil(p*stmtWords.length);
  stmtWords.forEach((w,i)=> w.classList.toggle('on', i<k)); }
const tlItems = $$('#tl > li');
function updateJourney(vh){ const r=$('#tl').getBoundingClientRect(); const p=clamp((vh*.62 - r.top)/r.height,0,1); $('#tlFill').style.transform=`scaleY(${p})`;
  tlItems.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < vh*.64)); }

/* ---------- cursor trail ---------- */
const trail = { on: FINE && !RM && !COARSE, cv:$('#trail'), pts:[], x:-100, y:-100, tx:-100, ty:-100, last:0, seen:false };
if(trail.on){ trail.ctx = trail.cv.getContext('2d'); addEventListener('pointermove', e => { if(e.pointerType!=='mouse') return; trail.tx=e.clientX; trail.ty=e.clientY; trail.last=performance.now(); if(!trail.seen){ trail.x=trail.tx; trail.y=trail.ty; trail.seen=true; } }); }
else trail.cv.style.display='none';
function sizeTrail(){ if(!trail.on) return; const d=Math.min(devicePixelRatio||1,2); trail.cv.width=innerWidth*d; trail.cv.height=innerHeight*d; trail.ctx.setTransform(d,0,0,d,0,0); }
function drawTrail(dark){ if(!trail.on) return; const c=trail.ctx; c.clearRect(0,0,innerWidth,innerHeight); if(!trail.seen) return;
  trail.x=lerp(trail.x,trail.tx,.3); trail.y=lerp(trail.y,trail.ty,.3); const idle = performance.now()-trail.last > 120;
  trail.pts.unshift([trail.x,trail.y]); const max = idle ? Math.max(1, trail.pts.length-2) : 36; if(trail.pts.length>max) trail.pts.length = Math.max(1, Math.min(max, trail.pts.length-1));
  const rgb = dark ? '176,130,255' : '96,40,232'; c.globalCompositeOperation = dark ? 'lighter' : 'source-over'; c.lineCap='round';
  const n=trail.pts.length; for(let i=0;i<n-1;i++){ const t=1-i/(n-1); c.strokeStyle=`rgba(${rgb},${(t*.55).toFixed(3)})`; c.lineWidth=.8+t*5.2; c.beginPath(); c.moveTo(trail.pts[i][0],trail.pts[i][1]); c.lineTo(trail.pts[i+1][0],trail.pts[i+1][1]); c.stroke(); }
  const g=c.createRadialGradient(trail.x,trail.y,0,trail.x,trail.y,20); g.addColorStop(0,`rgba(${rgb},.55)`); g.addColorStop(.35,`rgba(${rgb},.18)`); g.addColorStop(1,`rgba(${rgb},0)`);
  c.fillStyle=g; c.beginPath(); c.arc(trail.x,trail.y,20,0,Math.PI*2); c.fill(); c.fillStyle=`rgba(${dark?'240,230,255':rgb},.95)`; c.beginPath(); c.arc(trail.x,trail.y,2.4,0,Math.PI*2); c.fill();
  c.globalCompositeOperation='source-over'; }

/* ---------- gallery state ---------- */
const N = PROJECTS.length; const gal = { cur:0, vel:0, idx:-1, sec:$('#gallery'), stage:$('#galStage'), hits:$$('.gal__hit') };
function galProgress(){ const r=gal.sec.getBoundingClientRect(); return clamp(-r.top/(r.height-innerHeight),0,1); }
function galGo(i){ i=clamp(i,0,N-1); const top=gal.sec.getBoundingClientRect().top+scrollY; const y = top + (N>1? i/(N-1):0)*(gal.sec.offsetHeight-innerHeight); scrollToY(y, RM?{immediate:true}:{duration:1.1}); }
$('#galPrev').addEventListener('click', ()=>galGo(Math.round(gal.cur)-1)); $('#galNext').addEventListener('click', ()=>galGo(Math.round(gal.cur)+1));
gal.hits.forEach(b => { b.addEventListener('click', () => openModal(PROJECTS[+b.dataset.i].id, b)); b.addEventListener('focus', () => { if(Math.abs(+b.dataset.i - gal.cur) > .5) galGo(+b.dataset.i); }); });
function galKeys(e){ if(html.classList.contains('no-gl')) return; if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft') return; const r=gal.sec.getBoundingClientRect();
  if(r.top>1 || r.bottom<innerHeight-1) return; e.preventDefault(); galGo(Math.round(gal.cur)+(e.key==='ArrowRight'?1:-1)); }
function galCaption(i){ if(i===gal.idx) return; gal.idx=i; const p=PROJECTS[i]; $('#galCapTitle').textContent=p.title; $('#galCapMeta').textContent=`${p.year} / ${p.kind} / ${p.cat}`;
  $('#galCount').textContent=`${String(i+1).padStart(2,'0')} / ${String(N).padStart(2,'0')}`; }
galCaption(0);

/* =====================================================================
   WEBGL
   ===================================================================== */
const W = { ok:false, intro:0, dark:0, mouse:{x:0,y:0,tx:0,ty:0}, lens:{x:.5,y:.5,tx:.5,ty:.5,rev:0,trev:0,rad:.2}, introEnd:0, lastMove:0, ptr:{x:-1e4,y:-1e4,mouse:false} };
const D = 1200;
let texReady; // promise
function noGL(){ W.ok=false; html.classList.remove('gl-on'); html.classList.add('no-gl'); try{ W.renderer && W.renderer.setAnimationLoop(null); }catch(e){} if(W.canvas) W.canvas.style.display='none'; }
function initGL(){
  if(!window.THREE){ noGL(); return Promise.resolve(); }
  try{ const t=document.createElement('canvas'); if(!(t.getContext('webgl')||t.getContext('experimental-webgl'))){ noGL(); return Promise.resolve(); } }catch(e){ noGL(); return Promise.resolve(); }
  const T = THREE; const canvas = $('#gl'); W.canvas = canvas;
  let renderer; try{ renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true, premultipliedAlpha:true, powerPreference:'high-performance'}); }catch(e){ noGL(); return Promise.resolve(); }
  if(!renderer.getContext()){ noGL(); return Promise.resolve(); }
  W.renderer = renderer; renderer.setClearColor(0x000000, 0);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); noGL(); });
  const scene = new T.Scene(); const cam = new T.PerspectiveCamera(50, 1, 10, 6000); cam.position.z = D; W.scene=scene; W.cam=cam;
  const accent = new T.Color('#8b3dff'), accent2 = new T.Color('#c6a3ff');
  const base = { transparent:true, depthTest:false, depthWrite:false, premultipliedAlpha:true };

  /* portrait */
  const loader = new T.TextureLoader();
  texReady = new Promise(res => {
    const tex = loader.load('assets/portrait.webp', t => { res(true); }, undefined, () => { res(false); });
    tex.minFilter = T.LinearFilter; tex.magFilter = T.LinearFilter; tex.generateMipmaps = false; tex.anisotropy = 4; W.ptex = tex;
  });
  W.pu = { map:{value:W.ptex}, uAlpha:{value:0}, uMouse:{value:new T.Vector2(.5,.5)}, uReveal:{value:0}, uRadius:{value:.2}, uAspect:{value:PORTRAIT.ratio},
    uTime:{value:0}, uTexel:{value:new T.Vector2(1/800,1/1600)}, uCell:{value:4*Math.min(devicePixelRatio||1,1.75)}, uAccent:{value:new T.Color('#a46cff')} };
  const portrait = new T.Mesh(new T.PlaneGeometry(1,1), new T.ShaderMaterial(Object.assign({ uniforms:W.pu,
    vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`precision highp float; uniform sampler2D map; uniform float uAlpha,uReveal,uRadius,uAspect,uTime,uCell; uniform vec2 uMouse,uTexel; uniform vec3 uAccent; varying vec2 vUv;
      float b2(vec2 q){ return mod(2.*q.x+3.*q.y,4.); }
      float bayer4(vec2 p){ p=floor(p); return (4.*b2(mod(p,2.)) + b2(mod(floor(p/2.),2.)))/16.; }
      void main(){
        vec4 base=texture2D(map,vUv); if(base.a<.004) discard;
        vec2 asp=vec2(uAspect,1.); float d=distance(vUv*asp,uMouse*asp);
        float lens=smoothstep(uRadius,uRadius*.2,d)*uReveal;
        float m=step(bayer4(gl_FragCoord.xy/uCell)+.03,lens);
        float l=dot(base.rgb,vec3(.299,.587,.114));
        vec3 neon=mix(vec3(.05,0.,.2),uAccent*1.25,smoothstep(0.,.62,l)); neon=mix(neon,vec3(.97,.94,1.),smoothstep(.6,1.,l));
        neon*=.88+.12*sin(vUv.y*1100.+uTime*6.);
        float na=(texture2D(map,vUv+vec2(uTexel.x*3.,0.)).a+texture2D(map,vUv-vec2(uTexel.x*3.,0.)).a+texture2D(map,vUv+vec2(0.,uTexel.y*3.)).a+texture2D(map,vUv-vec2(0.,uTexel.y*3.)).a)*.25;
        float edge=clamp(base.a*(1.-na)*2.,0.,1.); neon+=uAccent*edge*1.6;
        float ring=smoothstep(.007,0.,abs(d-uRadius*.62))*uReveal;
        vec3 col=mix(base.rgb,neon,m)+uAccent*ring*.9;
        float a=clamp(base.a+ring*.6*uReveal,0.,1.)*uAlpha;
        gl_FragColor=vec4(col*a,a);
      }` }, base)));
  portrait.renderOrder = 2; scene.add(portrait); W.portrait = portrait;

  /* aura */
  W.au = { uTime:{value:0}, uDark:{value:0}, uAlpha:{value:0} };
  const aura = new T.Mesh(new T.PlaneGeometry(1,1), new T.ShaderMaterial(Object.assign({ uniforms:W.au,
    vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`precision highp float; uniform float uTime,uDark,uAlpha; varying vec2 vUv; void main(){
      float d=length(vUv-.5)*2.; float glow=pow(max(0.,1.-d),2.2);
      float ring=smoothstep(.018,0.,abs(d-(.62+.025*sin(uTime*1.3))))*.55;
      vec3 c=mix(vec3(.72,.55,1.),vec3(.55,.24,1.),uDark);
      float a=(glow*.85+ring)*mix(.5,.4,uDark)*uAlpha; gl_FragColor=vec4(c*a,a); }` }, base)));
  aura.renderOrder = 0; aura.position.z = -20; scene.add(aura); W.aura = aura;

  /* rings */
  const ringVS = `varying vec2 vUv; varying float vWz; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vWz=w.z; gl_Position=projectionMatrix*viewMatrix*w; }`;
  const ringFS = `precision highp float; uniform float uTime,uSpeed,uBase,uFront,uAlpha; uniform vec3 uA,uB; varying vec2 vUv; varying float vWz; void main(){
    if(uFront>.5 && vWz<0.) discard; if(uFront<.5 && vWz>=0.) discard;
    float head=pow(max(0.,cos((vUv.x-fract(uTime*uSpeed))*6.28318)),9.);
    vec3 c=mix(uA,uB,.5+.5*sin(vUv.x*6.28318))+head*.5; float a=(uBase+head*.55)*(uFront>.5?1.:.55)*uAlpha; a=clamp(a,0.,1.); gl_FragColor=vec4(c*a,a); }`;
  const sparkVS = `attribute float aA; attribute float aS; uniform float uTime,uSpd,uPR,uPersp; varying float vWz; varying float vS; void main(){
    float a=aA+uTime*uSpd*6.28318; vec3 p=vec3(cos(a),sin(a),0.); vec4 w=modelMatrix*vec4(p,1.); vWz=w.z; vS=aS; vec4 mv=viewMatrix*w;
    gl_PointSize=7.*uPR*(.55+aS*.7)*(${D.toFixed(1)}/-mv.z); gl_Position=projectionMatrix*mv; }`;
  const sparkFS = `precision highp float; uniform float uFront,uAlpha; uniform vec3 uB; varying float vWz; varying float vS; void main(){
    if(uFront>.5 && vWz<0.) discard; if(uFront<.5 && vWz>=0.) discard;
    float d=length(gl_PointCoord-.5)*2.; float a=pow(max(0.,1.-d),2.)*uAlpha*(uFront>.5?1.:.55)*(.6+vS*.4); gl_FragColor=vec4(mix(uB,vec3(1.),.5)*a,a); }`;
  W.rings = [];
  [{tube:.0075,base:.62,tilt:-1.3,roll:-.3,spd:.07,n:14,s:1},{tube:.0042,base:.32,tilt:-1.1,roll:.42,spd:-.045,n:8,s:1.28}].forEach((cfg,k) => {
    const grp = new T.Group(); const geo = new T.TorusGeometry(1, cfg.tube, 6, 220);
    const pg = new T.BufferGeometry(); const aA=new Float32Array(cfg.n), aS=new Float32Array(cfg.n), pos=new Float32Array(cfg.n*3);
    for(let i=0;i<cfg.n;i++){ aA[i]=i/cfg.n*Math.PI*2 + Math.random()*.3; aS[i]=Math.random(); }
    pg.setAttribute('position', new T.BufferAttribute(pos,3)); pg.setAttribute('aA', new T.BufferAttribute(aA,1)); pg.setAttribute('aS', new T.BufferAttribute(aS,1));
    const mats = [];
    [0,1].forEach(front => {
      const u = { uTime:{value:0}, uSpeed:{value:cfg.spd}, uBase:{value:cfg.base}, uFront:{value:front}, uAlpha:{value:0}, uA:{value:accent}, uB:{value:accent2} };
      const m = new T.Mesh(geo, new T.ShaderMaterial(Object.assign({uniforms:u, vertexShader:ringVS, fragmentShader:ringFS}, base))); m.renderOrder = front?3:1; m.frustumCulled=false; grp.add(m); mats.push(u);
      const su = { uTime:{value:0}, uSpd:{value:cfg.spd*1.6}, uPR:{value:1}, uPersp:{value:1}, uFront:{value:front}, uAlpha:{value:0}, uB:{value:accent2} };
      const pts = new T.Points(pg, new T.ShaderMaterial(Object.assign({uniforms:su, vertexShader:sparkVS, fragmentShader:sparkFS}, base))); pts.renderOrder = front?3:1; pts.frustumCulled=false; grp.add(pts); mats.push(su);
    });
    scene.add(grp); W.rings.push({grp, cfg, mats, k});
  });

  /* wireframes */
  const lineMat = () => new T.ShaderMaterial(Object.assign({ uniforms:{uAlpha:{value:0}, uC:{value:accent}},
    vertexShader:`void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`precision highp float; uniform float uAlpha; uniform vec3 uC; void main(){ gl_FragColor=vec4(uC*uAlpha,uAlpha); }` }, base));
  W.wires = [[new T.IcosahedronGeometry(1),-.30,.20,82],[new T.OctahedronGeometry(1),.34,.12,58],[new T.TetrahedronGeometry(1),-.36,-.12,44]].map(([g,x,y,s],i) => {
    const m = new T.LineSegments(new T.EdgesGeometry(g), lineMat()); m.renderOrder=1; m.frustumCulled=false; scene.add(m); return {m,x,y,s,i}; });

  /* particles */
  const NP = COARSE ? 90 : 170; const pp=new Float32Array(NP*3), ps=new Float32Array(NP), pd=new Float32Array(NP);
  for(let i=0;i<NP;i++){ pp[i*3]=(Math.random()*2-1)*.55; pp[i*3+1]=Math.random()*2-1; ps[i]=Math.random(); pd[i]=Math.random(); }
  const pgeo = new T.BufferGeometry(); pgeo.setAttribute('position', new T.BufferAttribute(pp,3)); pgeo.setAttribute('aSeed', new T.BufferAttribute(ps,1)); pgeo.setAttribute('aDepth', new T.BufferAttribute(pd,1));
  W.pu2 = { uTime:{value:0}, uScroll:{value:0}, uVw:{value:1}, uVh:{value:1}, uPR:{value:1}, uDark:{value:0}, uMouse:{value:new T.Vector2()}, uAlpha:{value:0} };
  const parts = new T.Points(pgeo, new T.ShaderMaterial(Object.assign({ uniforms:W.pu2,
    vertexShader:`attribute float aSeed; attribute float aDepth; uniform float uTime,uScroll,uVw,uVh,uPR; uniform vec2 uMouse; varying float vA; void main(){
      vec3 p=vec3(position.x*uVw, position.y*uVh*.6, (aDepth-.5)*520.);
      p.x+=sin(uTime*.3+aSeed*20.)*18.; p.y+=cos(uTime*.25+aSeed*13.)*14.;
      p.xy+=uMouse*vec2(40.,26.)*(.25+aDepth);
      p.y=mod(p.y+uScroll*(.04+aDepth*.14)+uVh*.6,uVh*1.2)-uVh*.6;
      vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=(2.+aSeed*2.6+aDepth*2.)*uPR*(${D.toFixed(1)}/-mv.z); gl_Position=projectionMatrix*mv; vA=mix(.35,.85,aDepth); }`,
    fragmentShader:`precision highp float; uniform float uDark,uAlpha; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; float f=max(0.,1.-d); f*=f;
      vec3 c=mix(vec3(.33,.12,.82),vec3(.82,.72,1.),uDark); float a=f*vA*mix(.7,1.,uDark)*uAlpha; gl_FragColor=vec4(c*a,a); }` }, base)));
  parts.renderOrder = -1; parts.frustumCulled = false; scene.add(parts);

  /* gallery planes */
  W.gp = PROJECTS.map((p,i) => {
    const cv = document.createElement('canvas'); cv.width=720; cv.height=900; const c=cv.getContext('2d');
    const tex = new T.CanvasTexture(cv); tex.minFilter=T.LinearFilter; tex.generateMipmaps=false; tex.anisotropy=4;
    if(p.image){ c.fillStyle='#1d1433'; c.fillRect(0,0,720,900); const img=new Image(); img.onload=()=>{ const s=Math.max(720/img.width,900/img.height), w=img.width*s, h=img.height*s; c.drawImage(img,(720-w)/2,(900-h)/2,w,h); tex.needsUpdate=true; }; img.onerror=()=>{ c.drawImage(galCover(p),0,0); tex.needsUpdate=true; }; img.src=p.image; }
    else { c.drawImage(galCover(p),0,0); }
    tex.needsUpdate = true;
    const u = { map:{value:tex}, uCx:{value:0}, uSize:{value:new T.Vector2(400,500)}, uCurve:{value:.0011}, uVel:{value:0}, uTime:{value:0}, uHover:{value:0}, uAlpha:{value:0} };
    const m = new T.Mesh(new T.PlaneGeometry(1,1,44,6), new T.ShaderMaterial(Object.assign({ uniforms:u,
      vertexShader:`uniform float uCx,uCurve,uVel,uTime,uHover; uniform vec2 uSize; varying vec2 vUv,vP; varying float vShade; void main(){
        vec3 p=position; p.xy*=uSize; float gx=uCx+p.x; float ang=gx*uCurve; float Rc=1./uCurve; float ax=abs(uv.x-.5)*2.;
        float x=Rc*sin(ang); float z=Rc*(cos(ang)-1.);
        float y=p.y+sin(gx*.006+uTime*1.4+uv.y*3.)*uVel*30.*ax;
        z-=abs(uVel)*pow(ax,2.)*60.; z+=uHover*34.; vShade=cos(ang); vUv=uv; vP=p.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(x,y,z,1.); }`,
      fragmentShader:`precision highp float; uniform sampler2D map; uniform vec2 uSize; uniform float uHover,uAlpha; varying vec2 vUv,vP; varying float vShade; void main(){
        float r=22.; vec2 q=abs(vP)-(uSize*.5-r); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;
        float al=1.-smoothstep(-1.,1.,d); float rim=al*(1.-smoothstep(0.,2.2,-d));
        vec3 col=texture2D(map,vUv).rgb*(.46+.54*vShade)*(1.+uHover*.14)+rim*.24;
        float a=al*uAlpha*smoothstep(0.,.25,vShade); gl_FragColor=vec4(col*a,a); }` }, base)));
    m.renderOrder = 5; m.frustumCulled = false; m.visible=false; scene.add(m); return {m,u,hover:0};
  });
  gal.hits.forEach((b,i) => { b.addEventListener('mouseenter',()=>W.gp[i].hover=1); b.addEventListener('mouseleave',()=>W.gp[i].hover=0); b.addEventListener('blur',()=>W.gp[i].hover=0); });

  W.ok = true; html.classList.add('gl-on'); resizeGL();
  return texReady;
}
function resizeGL(){ if(!W.ok) return; const vw=innerWidth, vh=innerHeight; const pr=Math.min(devicePixelRatio||1, COARSE?1.5:1.75);
  W.renderer.setPixelRatio(pr); W.renderer.setSize(vw,vh,false); W.cam.aspect=vw/vh; W.cam.fov=2*Math.atan(vh/2/D)*180/Math.PI; W.cam.updateProjectionMatrix(); W.pr=pr;
  W.pu.uCell.value = 4*pr; }
addEventListener('resize', () => { resizeGL(); sizeTrail(); });
addEventListener('pointermove', e => { W.mouse.tx=(e.clientX/innerWidth)*2-1; W.mouse.ty=-((e.clientY/innerHeight)*2-1); W.ptr.x=e.clientX; W.ptr.y=e.clientY; W.ptr.mouse=e.pointerType==='mouse'; W.lastMove=performance.now(); }, {passive:true});

function toWorld(r){ return { x: r.left + r.width/2 - innerWidth/2, y: innerHeight/2 - (r.top + r.height/2) }; }
function renderGL(t, vh, vw){
  const T=THREE; const time=t/1000; const sY = scrollY;
  W.mouse.x=lerp(W.mouse.x,W.mouse.tx,.06); W.mouse.y=lerp(W.mouse.y,W.mouse.ty,.06);
  W.dark = lerp(W.dark, document.body.dataset.theme==='dark'?1:0, .07);
  const intro = W.intro;
  /* hero */
  const heroR = $('#home').getBoundingClientRect(); const heroVis = heroR.bottom > 0;
  const pr = $('#portraitBox').getBoundingClientRect();
  const heroFade = 1 - smooth(.08,.8, -heroR.top/heroR.height);
  W.portrait.visible = W.aura.visible = heroVis; W.rings.forEach(r=>r.grp.visible=heroVis);
  if(heroVis){
    const c = toWorld(pr); W.portrait.position.set(c.x, c.y - (1-intro)*90, 0); W.portrait.scale.set(pr.width, pr.height, 1);
    W.portrait.rotation.y = W.mouse.x*.1; W.portrait.rotation.x = -W.mouse.y*.045;
    W.pu.uAlpha.value = intro*heroFade; W.pu.uTime.value=time; W.pu.uAspect.value = pr.width/pr.height;
    W.pu.uTexel.value.set(1/(W.ptex.image&&W.ptex.image.width||800), 1/(W.ptex.image&&W.ptex.image.height||1600));
    // lens control
    const L=W.lens; const inside = W.ptr.mouse && FINE && W.ptr.x>pr.left-40 && W.ptr.x<pr.right+40 && W.ptr.y>pr.top-20 && W.ptr.y<pr.bottom;
    const now=performance.now();
    if(inside && intro>.99){ L.tx=(W.ptr.x-pr.left)/pr.width; L.ty=1-(W.ptr.y-pr.top)/pr.height; L.trev=1; L.rad=.2; L.x=lerp(L.x,L.tx,.22); L.y=lerp(L.y,L.ty,.22); }
    else if(!RM && W.introEnd && (COARSE || now-W.lastMove>3800)){
      const since = (now - W.introEnd)/1000 - 4; const ph = since>=0 ? since % 12 : -1;
      if(ph>=0 && ph<5.5){ const pg=ph/5.5; L.x=PORTRAIT.headX + Math.sin(time*.7)*.1; L.y=lerp(.9,.12,pg); L.trev=Math.sin(pg*Math.PI)*1.1; L.rad=.15; } else L.trev=0;
    } else L.trev=0;
    L.rev=lerp(L.rev,L.trev,.08); W.pu.uReveal.value=L.rev; W.pu.uMouse.value.set(L.x,L.y); W.pu.uRadius.value=lerp(W.pu.uRadius.value,L.rad,.08);
    // aura
    const hx = pr.left + PORTRAIT.headX*pr.width, hy = pr.top + PORTRAIT.headY*pr.height;
    W.aura.position.set(hx - vw/2 + W.mouse.x*10, vh/2 - hy - (1-intro)*90 + W.mouse.y*8, -20); const as=.95*pr.height; W.aura.scale.set(as,as,1);
    W.au.uTime.value=time; W.au.uDark.value=W.dark; W.au.uAlpha.value=intro*heroFade;
    // rings
    const rx = pr.left + (PORTRAIT.headX+.01)*pr.width, ry = pr.top + PORTRAIT.neckY*pr.height; const R=.64*pr.width;
    W.rings.forEach(({grp,cfg,mats,k}) => {
      grp.position.set(rx - vw/2 + W.mouse.x*(14+k*10), vh/2 - ry - (1-intro)*90 + W.mouse.y*(10+k*8), 0);
      grp.scale.setScalar(R*cfg.s); grp.rotation.set(cfg.tilt + Math.sin(time*.4+k)*.05 + W.mouse.y*.08, W.mouse.x*.12, cfg.roll);
      mats.forEach(u => { u.uTime.value=time; u.uAlpha.value=intro*heroFade; if(u.uPR) u.uPR.value=W.pr; });
    });
  }
  /* wireframes */
  const showW = vw>760 && heroVis;
  W.wires.forEach(({m,x,y,s,i}) => { m.visible=showW; if(!showW) return;
    m.position.set(x*vw + W.mouse.x*(20+i*12), y*vh + W.mouse.y*(14+i*8) + sY*(.25+i*.1), 0); m.scale.setScalar(s);
    m.rotation.x = time*(.15+i*.05); m.rotation.y = time*(.2+i*.04); m.material.uniforms.uAlpha.value=.55*intro*heroFade; });
  /* particles */
  W.pu2.uTime.value=time; W.pu2.uScroll.value=sY; W.pu2.uVw.value=vw; W.pu2.uVh.value=vh; W.pu2.uPR.value=W.pr; W.pu2.uDark.value=W.dark; W.pu2.uMouse.value.set(W.mouse.x,W.mouse.y); W.pu2.uAlpha.value=intro;
  /* gallery */
  const gr = gal.sec.getBoundingClientRect(); const gVis = gr.top < vh && gr.bottom > 0;
  const st = gal.stage.getBoundingClientRect();
  const target = galProgress()*(N-1); gal.cur = RM ? target : lerp(gal.cur, target, .11); gal.vel = lerp(gal.vel, clamp((target-gal.cur)*.55,-1,1), .15);
  galCaption(clamp(Math.round(gal.cur),0,N-1));
  const Wd = Math.min(Math.min(st.height*.96, 600)*.8, vw*.74), H = Wd/.8, pitch = 1.2*Wd, Rc=1/.0011;
  const fade = smooth(.96*vh, .5*vh, st.top); const cy = vh/2 - (st.top + st.height/2);
  W.gp.forEach((g,i) => { g.m.visible = gVis; const b=gal.hits[i];
    if(!gVis){ b.style.visibility='hidden'; return; }
    const cx=(i-gal.cur)*pitch; g.u.uCx.value=cx; g.u.uSize.value.set(Wd,H); g.u.uVel.value=gal.vel; g.u.uTime.value=time; g.u.uAlpha.value=fade;
    g.u.uHover.value=lerp(g.u.uHover.value,g.hover,.12); g.m.position.set(0,cy,0);
    const ang=cx*.0011; const cs=Math.cos(ang);
    if(cs<.2 || fade<.05){ b.style.visibility='hidden'; return; }
    const X=Rc*Math.sin(ang), Z=Rc*(cs-1)+g.u.uHover.value*34, s=D/(D-Z); const w=Wd*Math.max(.18,cs)*s, h=H*s;
    const sx=vw/2+X*s-w/2, sy=vh/2-cy*s-h/2; b.style.visibility='visible'; b.style.width=w+'px'; b.style.height=h+'px'; b.style.transform=`translate(${sx}px,${sy}px)`;
  });
  W.renderer.render(W.scene, W.cam);
}
function smooth(a,b,x){ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); }

/* =====================================================================
   FRAME LOOP
   ===================================================================== */
let lastSec = '';
function frame(t){
  try{
    if(lenis) lenis.raf(t);
    const vh=innerHeight, vw=innerWidth, mid=vh/2;
    // active section
    let cur=null; for(const s of sections){ const r=s.getBoundingClientRect(); if(r.top<=mid && r.bottom>mid){ cur=s; break; } }
    if(cur && cur.id!==lastSec){ lastSec=cur.id; document.body.dataset.theme = cur.dataset.theme;
      const nid = cur.id==='contact'||cur.id==='footer' ? '' : cur.id; navLinks.forEach(a=>a.classList.toggle('on', a.dataset.sec===nid)); moveHl(); }
    const max = document.documentElement.scrollHeight - vh; $('#progress').style.transform = `scaleX(${max>0?clamp(scrollY/max,0,1):0})`;
    updateAbout(vh); updateJourney(vh); layoutSphere(false);
    drawTrail(document.body.dataset.theme==='dark');
    if(W.ok) renderGL(t, vh, vw);
    else { const target=galProgress()*(N-1); gal.cur=target; }
  }catch(err){ console.warn('WebGL disabled:', err); noGL(); }
  requestAnimationFrame(frame);
}

/* =====================================================================
   LOADER + INTRO
   ===================================================================== */
function heroIntro(){
  W.intro = 0;
  const done = () => { W.intro = 1; W.introEnd = performance.now(); };
  if(!G || RM){ done(); return; }
  const tl = G.timeline();
  tl.from('#heroName .l', {yPercent:118, duration:1.15, ease:'power4.out', stagger:.06}, 0)
    .from('#heroName em', {opacity:0, y:30, duration:.9, ease:'power3.out'}, .55)
    .from('#heroDash', {scaleX:0, duration:.7, ease:'power3.out'}, .3)
    .from('#heroLead .w>span', {yPercent:110, duration:.9, ease:'power3.out', stagger:.028}, .35)
    .from('#heroLine', {scaleY:0, duration:1, ease:'power3.inOut'}, .4)
    .from('#heroTag', {opacity:0, duration:.8}, .7)
    .from('#nav', {y:-70, opacity:0, duration:.9, ease:'power3.out'}, .2)
    .from('.hero__cue', {opacity:0, duration:.6}, 1);
  const o = {v:0}; tl.to(o, {v:1, duration:1.7, ease:'power3.out', onUpdate:()=>{ W.intro=o.v; }, onComplete:done}, .1);
  if(html.classList.contains('no-gl')) tl.from('#portraitImg', {y:90, opacity:0, duration:1.4, ease:'power3.out'}, .1);
}
function start(){
  const L = $('#loader'); const bar=$('#loaderBar'), pct=$('#loaderPct'); const t0=performance.now();
  const glP = initGL();
  const imgP = new Promise(r => { const i=$('#portraitImg'); if(i.complete) r(); else { i.addEventListener('load',r,{once:true}); i.addEventListener('error',r,{once:true}); } });
  const fontP = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  let p = 0, real = 0; const tasks=[glP,imgP,fontP]; tasks.forEach(pr => pr.then(()=>{ real+=1/tasks.length; }));
  const minT = new Promise(r=>setTimeout(r, 1400)); const maxT = new Promise(r=>setTimeout(r, 6000));
  const tick = () => { const tp = Math.min(1, (performance.now()-t0)/1400); p = lerp(p, Math.min(real, tp), .12); bar.style.transform=`scaleX(${p})`; pct.textContent=Math.round(p*100)+'%'; if(!L.dataset.done) requestAnimationFrame(tick); };
  tick();
  Promise.race([Promise.all([...tasks, minT]), maxT]).then(() => {
    bar.style.transform='scaleX(1)'; pct.textContent='100%'; L.dataset.done='1';
    setupReveal(); setupTilt(); moveHl();
    if(G && !RM){
      G.set(L, {clipPath:'inset(0 0 0% 0)'});
      const tl = G.timeline();
      tl.to('.loader__in', {y:-24, opacity:0, duration:.45, ease:'power2.in'})
        .to(L, {clipPath:'inset(0 0 100% 0)', duration:1.05, ease:'power4.inOut', onComplete:()=>{ L.style.display='none'; }}, '>-0.05')
        .add(heroIntro, '-=0.55');
    } else {
      L.style.transition='opacity .4s'; L.style.opacity='0'; setTimeout(()=>{ L.style.display='none'; }, 420); heroIntro();
    }
  });
  sizeTrail(); requestAnimationFrame(frame);
}
start();
}
