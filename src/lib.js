import { PROJECTS } from './data.js';
import { LOGO_ALIAS, LOGOS } from './logos.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const lerp = (a,b,t) => a + (b-a)*t;

/* ---------- icons ---------- */
const P = {
  server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  layout:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.4"/><path d="M11 18.5h2"/>',
  database:'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
  brain:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'
};
const GENERIC = {'rest apis':'server','rest':'server','h2':'database','file-based storage':'database','sensors':'chip','ml model front ends':'brain','microservices':'layers','oop':'code','data structures and algorithms':'code','mvc':'layout','ci':'wrench','payment integration':'layers','webview payments':'phone'};
/* logo for a skill name: brand logo if known, a simple line icon for concepts, nothing otherwise */
function logo(name){ const k=String(name).toLowerCase().replace(/\s+\d+(\.\d+)*$/,'').trim(); const slug=LOGO_ALIAS[k];
  if(slug && LOGOS[slug]){ const [c,d]=LOGOS[slug]; return `<svg class="si" viewBox="0 0 24 24" aria-hidden="true" fill="${c||'currentColor'}"><path d="${d}"/></svg>`; }
  const g=GENERIC[k]; return g ? `<svg class="si si--g" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[g]}</svg>` : ''; }
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]||P.code}</svg>`;
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

/* ---------- generated cover art ---------- */
const ART = {
  compass(c,u,p){ c.lineWidth=u*1.6; c.strokeStyle=p[3]; c.beginPath(); c.arc(0,0,u*26,0,Math.PI*2); c.stroke();
    c.fillStyle=p[3]; c.beginPath(); c.moveTo(0,-u*22); c.lineTo(u*6,0); c.lineTo(0,u*22); c.lineTo(-u*6,0); c.closePath(); c.globalAlpha=.9; c.fill(); c.globalAlpha=1;
    c.fillStyle=p[0]; c.beginPath(); c.arc(0,0,u*3,0,Math.PI*2); c.fill(); },
  route(c,u,p){ const n=[[-30,18],[-12,-14],[6,8],[22,-20],[30,14],[-26,-22],[12,24]];
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=u*.8; [[0,1],[1,2],[2,3],[3,4],[1,5],[2,6],[0,6],[6,4]].forEach(([a,b])=>{c.beginPath();c.moveTo(n[a][0]*u,n[a][1]*u);c.lineTo(n[b][0]*u,n[b][1]*u);c.stroke();});
    c.strokeStyle=p[3]; c.lineWidth=u*2.2; c.lineCap='round'; c.setLineDash([u*3,u*2.4]); c.beginPath(); c.moveTo(n[0][0]*u,n[0][1]*u); [1,2,3].forEach(i=>c.lineTo(n[i][0]*u,n[i][1]*u)); c.stroke(); c.setLineDash([]);
    n.forEach((q,i)=>{ c.fillStyle=i===0||i===3?p[3]:'#fff'; c.beginPath(); c.arc(q[0]*u,q[1]*u,u*(i===0||i===3?3.4:2),0,Math.PI*2); c.fill(); });
    c.fillStyle=p[3]; c.beginPath(); c.arc(n[3][0]*u,n[3][1]*u-u*8,u*4,Math.PI,0); c.lineTo(n[3][0]*u,n[3][1]*u-u*1); c.closePath(); c.fill(); },
  paw(c,u,p){ c.fillStyle=p[3]; c.beginPath(); c.ellipse(0,u*8,u*13,u*11,0,0,Math.PI*2); c.fill();
    [[-15,-8],[-6,-17],[6,-17],[15,-8]].forEach(([x,y])=>{c.beginPath();c.ellipse(x*u,y*u,u*4.6,u*6,0,0,Math.PI*2);c.fill();}); },
  phone(c,u,p){ rr(c,-u*15,-u*30,u*30,u*60,u*5); c.fillStyle='rgba(255,255,255,.95)'; c.fill();
    rr(c,-u*12,-u*25,u*24,u*14,u*2.4); c.fillStyle=p[2]; c.fill();
    for(let i=0;i<3;i++){ rr(c,-u*12,-u*8+i*u*9,u*24,u*7,u*1.6); c.fillStyle=i===0?p[3]:'rgba(0,0,0,.08)'; c.fill(); }
    rr(c,-u*12,u*20,u*24,u*6,u*3); c.fillStyle=p[1]; c.fill();
    c.fillStyle=p[0]; c.beginPath(); c.arc(u*22,-u*18,u*7,0,Math.PI*2); c.fill(); c.fillStyle=p[3]; c.font=`700 ${u*8}px sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('$',u*22,-u*17.6); },
  flame(c,u,p){ for(let i=0;i<46;i++){ const a=i*2.4, r=u*(18+((i*37)%17)); c.fillStyle=i%3?'rgba(255,255,255,.5)':p[3]; c.beginPath(); c.arc(Math.cos(a)*r*1.2,Math.sin(a)*r*.6+u*14,u*(.8+(i%4)*.35),0,Math.PI*2); c.fill(); }
    const g=c.createLinearGradient(0,u*22,0,-u*30); g.addColorStop(0,p[2]); g.addColorStop(1,p[3]); c.fillStyle=g;
    c.beginPath(); c.moveTo(0,-u*30); c.bezierCurveTo(u*18,-u*10,u*20,u*8,0,u*22); c.bezierCurveTo(-u*20,u*8,-u*16,-u*6,-u*6,-u*14); c.bezierCurveTo(-u*4,-u*6,-u*1,-u*4,0,-u*30); c.fill();
    c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(0,-u*4); c.bezierCurveTo(u*8,u*4,u*8,u*14,0,u*18); c.bezierCurveTo(-u*8,u*14,-u*6,u*6,0,-u*4); c.fill(); },
  basket(c,u,p){ const bars=[14,20,26,32]; bars.forEach((h,i)=>{ rr(c,(-22+i*12)*u,(-6-h)*u,u*8,h*u,u*1.8); c.fillStyle=i===3?p[3]:'rgba(255,255,255,.55)'; c.fill(); });
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(-u*28,-u*4); c.lineTo(u*28,-u*4); c.lineTo(u*22,u*26); c.lineTo(-u*22,u*26); c.closePath(); c.fill();
    c.strokeStyle=p[1]; c.lineWidth=u*1.4; for(let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(i*u*9,u*1); c.lineTo(i*u*7.5,u*22); c.stroke(); }
    c.strokeStyle='#fff'; c.lineWidth=u*2.4; c.beginPath(); c.arc(0,-u*4,u*20,Math.PI,0); c.stroke(); },
  sensor(c,u,p){ rr(c,-u*14,-u*30,u*28,u*56,u*4); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=u*1.6; c.stroke();
    c.save(); rr(c,-u*12.4,-u*28.4,u*24.8,u*52.8,u*3); c.clip(); c.fillStyle=p[2]; c.beginPath(); c.moveTo(-u*14,-u*2);
    for(let x=-14;x<=14;x+=1) c.lineTo(x*u,(-2+Math.sin(x*.45)*1.6)*u); c.lineTo(u*14,u*28); c.lineTo(-u*14,u*28); c.closePath(); c.globalAlpha=.85; c.fill(); c.globalAlpha=1; c.restore();
    c.strokeStyle=p[3]; c.lineWidth=u*1.6; for(let i=1;i<=3;i++){ c.globalAlpha=1-i*.25; c.beginPath(); c.arc(u*22,-u*22,u*5*i,-Math.PI*.75,-Math.PI*.25+Math.PI*.5); c.stroke(); } c.globalAlpha=1;
    rr(c,u*17,-u*25,u*10,u*6,u*1.4); c.fillStyle='#fff'; c.fill();
    c.fillStyle='rgba(255,255,255,.7)'; for(let i=0;i<4;i++){ c.fillRect(-u*20,(-22+i*12)*u,u*4,u*.8); } },
  building(c,u,p){ rr(c,-u*22,-u*28,u*26,u*56,u*2); c.fillStyle='rgba(255,255,255,.92)'; c.fill();
    rr(c,u*6,-u*12,u*18,u*40,u*2); c.fillStyle=p[3]; c.fill();
    c.fillStyle=p[1]; for(let r=0;r<7;r++) for(let k=0;k<3;k++){ c.fillRect((-19+k*8)*u,(-24+r*7)*u,u*4.5,u*4); }
    c.fillStyle=p[0]; for(let r=0;r<5;r++) for(let k=0;k<2;k++){ c.fillRect((9+k*8)*u,(-8+r*7)*u,u*4,u*4); }
    c.fillStyle=p[2]; c.beginPath(); c.arc(u*24,-u*24,u*6,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.font=`800 ${u*7}px sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('%',u*24,-u*23.6); },
  chart(c,u,p){ [12,22,16,30,26,38].forEach((h,i)=>{ rr(c,(-27+i*9.4)*u,(24-h)*u,u*6.4,h*u,u*1.5); c.fillStyle=i===5?p[3]:'rgba(255,255,255,.6)'; c.fill(); }); }
};
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function coverArt(p, w, h){
  const cv = document.createElement('canvas'); cv.width=w; cv.height=h; const c = cv.getContext('2d'); const pal=p.pal;
  const g = c.createLinearGradient(0,0,w,h); g.addColorStop(0,pal[0]); g.addColorStop(.55,pal[1]); g.addColorStop(1,pal[2]); c.fillStyle=g; c.fillRect(0,0,w,h);
  [[.2,.25,pal[2],.55],[.85,.8,pal[3],.35],[.75,.15,pal[1],.5]].forEach(([x,y,col,a])=>{ const r=c.createRadialGradient(x*w,y*h,0,x*w,y*h,Math.max(w,h)*.55);
    r.addColorStop(0,hexA(col,a)); r.addColorStop(1,hexA(col,0)); c.fillStyle=r; c.fillRect(0,0,w,h); });
  const u = Math.min(w,h)/100;
  c.strokeStyle='rgba(255,255,255,.06)'; c.lineWidth=1; for(let x=0;x<w;x+=u*7){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();} for(let y=0;y<h;y+=u*7){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
  c.save(); c.translate(w/2,h/2); c.shadowColor='rgba(0,0,0,.35)'; c.shadowBlur=u*6; c.shadowOffsetY=u*2; (ART[p.art]||ART.chart)(c,u*1.05,pal); c.restore();
  const v=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,.45)'); c.fillStyle=v; c.fillRect(0,0,w,h);
  return cv;
}
function hexA(hex,a){ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; }
const coverCache = {};
function genCover(p){ if(!coverCache[p.id]) coverCache[p.id]=coverArt(p,1000,625).toDataURL('image/jpeg',.86); return coverCache[p.id]; }
function cardCover(p){ return p.image || genCover(p); }
const galCache = {};
function galCover(p){ if(!galCache[p.id]) galCache[p.id]=coverArt(p,720,900); return galCache[p.id]; }
/* if a project image fails to load, switch that project back to generated art everywhere */
window.__imgFail = function(img, id, tall){ img.onerror = null; const p = PROJECTS.find(x=>x.id===id); if(!p) return;
  if(p.image) console.info('Project image not found, using generated cover: ' + p.image); p.image = '';
  img.src = tall ? galCover(p).toDataURL('image/jpeg',.85) : genCover(p); };

export { P, logo, icon, ARROW, EXT, genCover, cardCover, galCover };
