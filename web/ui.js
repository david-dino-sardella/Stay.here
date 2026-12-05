const CHAIR = (h=28) => `<img class='chairimg' src='nohere-4x%20.png' data-alt='nohere-4x.png|chair.png' onerror="var a=(this.dataset.alt||'').split('|');var n=a.shift();this.dataset.alt=a.join('|');if(n)this.src=n;" alt='' style='height:${h}px;width:auto;flex:none;display:block'>`;
document.head.insertAdjacentHTML('beforeend', `<style>.slot.on .chairimg{filter:brightness(0) saturate(100%) invert(10%) sepia(60%) saturate(4000%) hue-rotate(250deg)}.plusWrap{position:relative;display:inline-block;vertical-align:middle}.plusWrap .plusBtn,.limeBtn,.rangeBtn{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.6);background:linear-gradient(160deg,#F3FF85,var(--lime) 50%,#B5E100);color:var(--night);font:inherit;font-weight:900;font-size:24px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 2px 6px rgba(8,2,60,.35);transition:transform .3s var(--pop)}.plusWrap .plusBtn{transition:transform .3s var(--pop)}.plusWrap .plusBtn:hover,.plusWrap.open .plusBtn{transform:scale(1.1) rotate(90deg)}.limeBtn:hover{transform:scale(1.1)}.limeBtn svg{width:20px;height:20px}.rangeBtn{font-size:14px;font-weight:800}.rangeBtn:hover,.plusWrap.open .rangeBtn{transform:scale(1.1)}.plusMenu{position:absolute;right:0;top:52px;min-width:210px;padding:8px;border-radius:18px;background:linear-gradient(160deg,#2a1590,#1a0b66);border:1px solid var(--glass-b);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 18px 40px rgba(8,2,60,.5);opacity:0;transform:translateY(-8px) scale(.95);transform-origin:top right;pointer-events:none;transition:opacity .25s ease,transform .3s var(--pop);z-index:60;text-align:left}.plusMenu::before{content:'';position:absolute;top:-12px;left:0;right:0;height:12px}.plusWrap.open .plusMenu{opacity:1;transform:none;pointer-events:auto}.plusMenu a{display:block;padding:12px 14px;border-radius:12px;color:#fff;text-decoration:none;font-weight:600;font-size:14px;white-space:nowrap;transition:background .2s ease}.plusMenu a:hover{background:rgba(255,255,255,.14)}.plusMenu a.on{background:rgba(212,255,0,.18);color:var(--lime)}.tbR{display:flex;align-items:center;gap:8px}@media (hover:hover){.plusWrap:hover .plusMenu{opacity:1;transform:none;pointer-events:auto}.bellWrap:hover .bellPanel{opacity:1;transform:none;pointer-events:auto}.bellWrap:hover .bellBtn{transform:scale(1.08);border-color:var(--lime)}.bellWrap::after{content:'';position:absolute;left:0;right:0;top:100%;height:14px}}</style>`);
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
