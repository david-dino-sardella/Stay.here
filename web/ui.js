(function(){if(document.querySelector('link[data-stay-font]'))return;const h=document.head;[['preconnect','https://fonts.googleapis.com',''],['preconnect','https://fonts.gstatic.com','anonymous']].forEach(([r,u,c])=>{const l=document.createElement('link');l.rel=r;l.href=u;if(c)l.crossOrigin=c;h.appendChild(l)});const f=document.createElement('link');f.rel='stylesheet';f.dataset.stayFont='1';f.href='https://fonts.googleapis.com/css2?family=Geologica:wght@400;600;700;900&display=swap';h.appendChild(f);function landmark(){const w=document.querySelector('.wrap');if(w&&!w.getAttribute('role'))w.setAttribute('role','main')}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',landmark);else landmark();})();
const CHAIR = (h=28) => `<img class='chairimg' src='nohere-4x.png' data-alt='chair.png' onerror="var a=(this.dataset.alt||'').split('|');var n=a.shift();this.dataset.alt=a.join('|');if(n)this.src=n;" alt='' style='height:${h}px;width:auto;flex:none;display:block'>`;
if(!window.__stayErr){window.__stayErr=1;const s=document.createElement('script');s.src='errors.js';document.head.appendChild(s)}
document.head.insertAdjacentHTML('beforeend', `<style>.slot.on .chairimg{filter:brightness(0) saturate(100%) invert(10%) sepia(60%) saturate(4000%) hue-rotate(250deg)}.plusWrap{position:relative;display:inline-block;vertical-align:middle}.plusWrap .plusBtn,.limeBtn,.rangeBtn{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.6);background:linear-gradient(160deg,#F3FF85,var(--lime) 50%,#B5E100);color:var(--night);font:inherit;font-weight:900;font-size:24px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 2px 6px rgba(8,2,60,.35);transition:transform .3s var(--pop)}.plusWrap .plusBtn{transition:transform .3s var(--pop)}.plusWrap .plusBtn:hover,.plusWrap.open .plusBtn{transform:scale(1.1) rotate(90deg)}.limeBtn:hover{transform:scale(1.1)}.limeBtn svg{width:20px;height:20px}.rangeBtn{font-size:14px;font-weight:800}.rangeBtn:hover,.plusWrap.open .rangeBtn{transform:scale(1.1)}.plusMenu{position:absolute;right:0;top:52px;min-width:210px;padding:8px;border-radius:18px;background:linear-gradient(160deg,#2a1590,#1a0b66);border:1px solid var(--glass-b);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 18px 40px rgba(8,2,60,.5);opacity:0;transform:translateY(-8px) scale(.95);transform-origin:top right;pointer-events:none;transition:opacity .25s ease,transform .3s var(--pop);z-index:60;text-align:left}.plusMenu::before{content:'';position:absolute;top:-12px;left:0;right:0;height:12px}.plusWrap.open .plusMenu{opacity:1;transform:none;pointer-events:auto}.plusMenu a{display:block;padding:12px 14px;border-radius:12px;color:#fff;text-decoration:none;font-weight:600;font-size:14px;white-space:nowrap;transition:background .2s ease}.plusMenu a:hover{background:rgba(255,255,255,.14)}.plusMenu a.on{background:rgba(212,255,0,.18);color:var(--lime)}.tbR{display:flex;align-items:center;gap:8px}@media (hover:hover){.plusWrap:hover .plusMenu{opacity:1;transform:none;pointer-events:auto}.bellWrap:hover .bellPanel{opacity:1;transform:none;pointer-events:auto}.bellWrap:hover .bellBtn{transform:scale(1.08);border-color:var(--lime)}.bellWrap::after{content:'';position:absolute;left:0;right:0;top:100%;height:14px}}.iconAct{width:36px!important;height:36px!important;min-width:36px;padding:0!important;margin:0!important;border-radius:50%!important;display:inline-flex!important;align-items:center;justify-content:center;flex:none;line-height:1}.iconAct svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}.iconAct.del{color:#FF4D6D!important;border:1.5px solid #FF4D6D!important}.iconAct.del:not(:disabled):hover{border-color:#FF4D6D!important;box-shadow:0 0 0 3px rgba(255,77,109,.2)}</style>`);
function logo(sub){ return `<a class='logo' href='index.html' aria-label='Stay home page' style='color:inherit;text-decoration:none;cursor:pointer'>${CHAIR(48)}<div><b>stay<i>.</i>here</b>${sub?`<div class='muted' style='font-size:12px'>${sub}</div>`:''}</div></a>`; }
const esc = s => { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; };
document.addEventListener('click', e => {
  const so = e.target.closest('[data-so]');
  if(so){ e.preventDefault(); sessionStorage.clear(); location.href = 'businesses.html'; return; }
  const btn = e.target.closest('.plusWrap > button');
  document.querySelectorAll('.plusWrap.open').forEach(w => { if(!btn || w !== btn.parentElement) w.classList.remove('open'); });
  if(btn){ btn.parentElement.classList.toggle('open'); return; }
  if(e.target.closest('.plusMenu a')) document.querySelectorAll('.plusWrap.open').forEach(w => w.classList.remove('open'));
});
(function(){
  function plusIcon(){
    const pin = sessionStorage.getItem('companyPin');
    const bar = document.querySelector('.topbar');
    if(!pin || !bar || /settings/.test(location.pathname)) return;
    const old = bar.querySelector('a[title=Settings]'); if(old) old.remove();
    const host = bar.lastElementChild;
    if(!host || host.tagName !== 'DIV' || host.querySelector('.plusWrap')) return;
    const w = document.createElement('div');
    w.className = 'plusWrap';
    w.innerHTML = `<button class='plusBtn' type='button' aria-label='Menu'>+</button><div class='plusMenu'><a href='settings.html'>Settings</a><a href='plans.html'>Your plan</a><a href='#' data-so='1'>Sign out</a></div>`;
    host.insertBefore(w, host.firstChild);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', plusIcon); else plusIcon();
})();
(function(){
  const ICONS = {
    delete: "<svg viewBox='0 0 24 24'><path d='M3 6h18'/><path d='M8 6V4h8v2'/><path d='M19 6l-1 14H6L5 6'/><path d='M10 11v6'/><path d='M14 11v6'/></svg>",
    archive: "<svg viewBox='0 0 24 24'><rect x='3' y='4' width='18' height='4' rx='1'/><path d='M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8'/><path d='M10 12h4'/></svg>",
    restore: "<svg viewBox='0 0 24 24'><path d='M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8'/><path d='M3 3v5h5'/></svg>"
  };
  const LABEL = {delete:'Delete', archive:'Archive', restore:'Restore'};
  function convert(b){
    if(b.dataset.iconDone || b.closest('.smenu,.plusMenu')) return;
    const t = (b.textContent || '').trim().toLowerCase();
    if(!ICONS[t]) return;
    b.dataset.iconDone = '1';
    b.classList.add('iconAct');
    if(t === 'delete') b.classList.add('del');
    b.setAttribute('aria-label', LABEL[t]);
    b.setAttribute('title', LABEL[t]);
    b.innerHTML = ICONS[t];
  }
  function scan(root){ (root || document).querySelectorAll('button').forEach(convert); }
  function start(){ scan(); new MutationObserver(() => scan()).observe(document.body, {childList:true, subtree:true, characterData:true}); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* One search for everything: every word typed must be found somewhere in the record. */
function stayMatch(record, query){
  const plain=v=>String(v).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const q=plain(query).trim(); if(!q) return true;
  const text=[], digits=[], numbers=[];
  (function add(v,k){
    if(v===null||v===undefined||/(^id$|_id$|pin|token)/i.test(k)) return;
    if(typeof v==='object') return Object.entries(v).forEach(([key,x])=>add(x,key));
    if(typeof v==='boolean') return text.push(/marketing/i.test(k)?(v?'marketing:yes':'marketing:no'):'');
    if(typeof v==='number') return numbers.push(String(v));
    text.push(plain(v));
    if(/_at$|date|birth|joined|created/i.test(k)){const d=new Date(v); if(!isNaN(d)) text.push(plain(d.toLocaleDateString()+' '+d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})));return}
    const n=String(v).replace(/\D/g,''); if(n&&/phone|code/i.test(k)) digits.push(n);
  })(record,'');
  const hay=text.join(' \n ');
  const hasDigits=n=>digits.some(d=>d.includes(n)||(n[0]==='0'&&n.length>5&&d.includes(n.replace(/^0+/,''))));
  if(/^[\d\s+()./-]+$/.test(q)){const n=q.replace(/\D/g,''); if(n&&(hasDigits(n)||numbers.includes(n))) return true}
  return q.split(/\s+/).every(t=>hay.includes(t)||numbers.includes(t)||(/^\+?\d{3,}$/.test(t)&&hasDigits(t.replace(/\D/g,''))));
}

/* flat keys, card hover and page shade */
(function(){const l=document.createElement('link');l.rel='stylesheet';l.href='theme.css';document.head.appendChild(l)})();
[['light','#481DFF'],['dark','#140A48']].forEach(([m,c])=>document.head.insertAdjacentHTML('beforeend',`<meta name='theme-color' media='(prefers-color-scheme: ${m})' content='${c}'>`));
