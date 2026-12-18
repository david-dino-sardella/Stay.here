/* Stay motion: switches, sliding tabs, stamps, ticket tear, PIN feedback, save buttons. */
(function(){
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const pop='cubic-bezier(.34,1.45,.5,1)';
let css=`
input[type=checkbox]{-webkit-appearance:none!important;appearance:none!important;position:relative;flex:none;width:48px!important;height:28px!important;padding:0!important;margin:0;border-radius:99px!important;border:1px solid rgba(255,255,255,.35)!important;background:rgba(255,255,255,.18)!important;cursor:pointer;transition:background .2s}
input[type=checkbox]::after{content:'';position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:99px;background:#fff;box-shadow:0 2px 6px #0006;transition:left .26s ${pop},width .15s}
input[type=checkbox]:active::after{width:28px}
input[type=checkbox]:checked{background:var(--a,var(--lime,#D4FF00))!important}
input[type=checkbox]:checked::after{left:22px;background:var(--on-a,#0E0725)}
input[type=checkbox]:checked:active::after{left:16px}
input[type=checkbox]:focus-visible{outline:3px solid var(--a,var(--lime,#D4FF00));outline-offset:3px}
.tg .sw::after{transition:transform .26s ${pop},width .15s!important}
.tg:active .sw::after{width:20px}.tg.on:active .sw::after,.tg.fixed:active .sw::after{transform:translateX(10px)!important}
.mslide{position:relative;isolation:isolate}
.mslide::before{content:'';position:absolute;z-index:-1;left:0;top:0;width:var(--mw);height:var(--mh);transform:translate(var(--mx),var(--my));border-radius:99px;background:var(--a,var(--lime,#D4FF00));transition:transform .3s ${pop},width .3s ${pop}}
.mslide>button.on{background:transparent!important}
.mstamps{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.mst{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:23px;line-height:1;background:color-mix(in srgb,var(--so,#fff) 18%,transparent)}
.mst>*{opacity:.35}.mst.on{background:var(--sb,#c080ff)}.mst.on>*{opacity:1}.mst.fin{box-shadow:0 0 0 2px var(--sr,#fff)}
.mst img{width:62%;height:62%;object-fit:contain}
.mst.on.new,.pass .pst.on.new{animation:mthump .45s ${pop} both}
@keyframes mthump{0%{transform:scale(2.1) rotate(-14deg);opacity:0}55%{transform:scale(.86,.8);opacity:1}100%{transform:none}}
.mbit{position:fixed;width:9px;height:14px;border-radius:2px;pointer-events:none;z-index:10000}
.mticket{margin:12px 0;text-align:center;font-weight:900;text-transform:uppercase}
.mticket div{background:var(--lime,#D4FF00);color:#0E0725;padding:14px}
.mticket .t1{border-radius:16px 16px 0 0;border-bottom:3px dashed #0E0725}
.mticket .t2{border-radius:0 0 16px 16px;transform-origin:left top;transition:transform .7s cubic-bezier(.5,-.4,.7,1),opacity .5s .25s}
.mticket.torn .t2{transform:translateY(80px) rotate(14deg);opacity:0}
.dots.mbad span{background:#FF4D6D!important;border-color:#FF4D6D!important}
.dots.mok{align-items:center}.dots.mok svg{height:30px;width:40px;fill:none;stroke:var(--lime,#D4FF00);stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:70;animation:mdraw .3s ease both}
@keyframes mdraw{from{stroke-dashoffset:70}to{stroke-dashoffset:0}}
.mspin{display:inline-block;width:16px;height:16px;border-radius:50%;border:3px solid currentColor;border-right-color:transparent;animation:mspin .6s linear infinite}
@keyframes mspin{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:reduce){.mslide::before,input[type=checkbox]::after,.mticket .t2{transition:none}.mst,.pass .pst,.dots,.mspin{animation:none!important}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const icon=i=>/^data:image\/[A-Za-z0-9+/=:;,.-]+$/.test(i||'')?`<img src='${i}' alt=''>`:`<span>${esc(i||'⭐')}</span>`;
function stamps(card,need,filled,fresh){
  card=card||{};const fin=card.finalIcon===undefined?'🎁':card.finalIcon;
  const hex=(v,f)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:f;
  const sb=hex(card.stampBg,'#c080ff');
  return `<div class='mstamps' role='img' aria-label='${filled} of ${need} stamps' style='--sb:${sb};--so:${hex(card.stampOff,'#ffffff')};--sr:${hex(card.stampRing,'#ffffff')}'>`+Array.from({length:need},(_,i)=>`<div class='mst ${i<filled?'on':''} ${fresh&&i===filled-1?'new':''} ${i===need-1?'fin':''}'>${icon(i===need-1&&fin?fin:card.icon)}</div>`).join('')+'</div>';
}
function burst(el){
  if(still()||!el)return;const r=el.getBoundingClientRect();
  for(let i=0;i<36;i++){const p=document.createElement('i');p.className='mbit';p.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/2}px;background:${['#D4FF00','#fff','#FF4D6D'][i%3]}`;document.body.append(p);
    const x=(Math.random()-.5)*340,y=-60-Math.random()*180;p.animate([{transform:'none'},{transform:`translate(${x*.7}px,${y}px) rotate(200deg)`,offset:.45},{transform:`translate(${x}px,${y+320}px) rotate(520deg)`,opacity:0}],{duration:1100,easing:'cubic-bezier(.2,.6,.4,1)'}).onfinish=()=>p.remove()}
}
function tear(host,title){
  const t=document.createElement('div');t.className='mticket';t.setAttribute('aria-hidden','true');t.innerHTML=`<div class='t1'>${esc(title)}</div><div class='t2'>Redeemed</div>`;
  host.prepend(t);setTimeout(()=>t.classList.add('torn'),250);setTimeout(()=>t.remove(),1500);
}
function pin(dots,ok){
  if(ok){dots.classList.add('mok');dots.innerHTML="<svg viewBox='0 0 60 44'><path d='M8 23l15 15L52 7'/></svg>";return new Promise(r=>setTimeout(r,still()?0:380))}
  dots.classList.add('mbad');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)dots.animate([0,-14,14,-14,14,0].map(x=>({transform:`translateX(${x}px)`})),400);return new Promise(r=>setTimeout(()=>{dots.classList.remove('mbad');r()},still()?0:400));
}
function saving(btn){
  const html=btn.innerHTML,w=btn.offsetWidth;btn.disabled=true;btn.style.minWidth=w+'px';btn.innerHTML="<span class='mspin' aria-label='Saving'></span>";
  return ok=>new Promise(res=>{const reset=()=>{btn.innerHTML=html;btn.disabled=false;btn.style.minWidth=''};if(!ok){reset();return res()}btn.textContent='Saved ✓';setTimeout(()=>{res();setTimeout(reset,500)},600)});
}
const seen={};
function roll(el,key){
  const to=Number(el.textContent),from=seen[key];if(!/^\d+$/.test(el.textContent.trim()))return;seen[key]=to;
  if(from===undefined||from===to||still())return;const t0=performance.now();el.textContent=from;
  (function step(t){const k=Math.min(1,Math.max(0,t-t0)/280);el.textContent=Math.round(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)})(t0);
}
const last={};
function slide(){
  document.querySelectorAll('.atabs,.ptabs,.tabs,.tabs2').forEach(c=>{
    const on=c.querySelector(':scope>button.on');if(!on||!on.offsetWidth)return;
    const v=[on.offsetLeft,on.offsetTop,on.offsetWidth,on.offsetHeight],sig=v.join();if(c._m===sig)return;
    const set=a=>['--mx','--my','--mw','--mh'].forEach((n,i)=>c.style.setProperty(n,a[i]+'px'));
    const key=c.id||c.classList[0];if(!c._m){set(last[key]||v);c.classList.add('mslide');c.offsetWidth}
    c._m=sig;last[key]=v;set(v);
  });
}
const start=()=>{let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;slide()})}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});addEventListener('resize',slide);slide()};
if(document.body)start();else addEventListener('DOMContentLoaded',start);
window.MOTION={stamps,burst,tear,pin,saving,roll};
})();
