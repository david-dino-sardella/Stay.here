const CHAIR = (h=28) => `<img class='chairimg' src='nohere-4x%20.png' data-alt='nohere-4x.png|chair.png' onerror="var a=(this.dataset.alt||'').split('|');var n=a.shift();this.dataset.alt=a.join('|');if(n)this.src=n;" alt='' style='height:${h}px;width:auto;flex:none;display:block'>`;
document.head.insertAdjacentHTML('beforeend', `<style>.slot.on .chairimg{filter:brightness(0) saturate(100%) invert(10%) sepia(60%) saturate(4000%) hue-rotate(250deg)}.plusWrap{position:relative;display:inline-block;vertical-align:middle;margin-right:10px}.plusBtn{width:38px;height:38px;border-radius:50%;border:0;background:var(--lime);color:var(--night);font:inherit;font-weight:900;font-size:24px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:transform .3s var(--pop),box-shadow .3s ease}.plusBtn:hover,.plusWrap.open .plusBtn{transform:scale(1.12) rotate(90deg);box-shadow:0 0 0 5px rgba(212,255,0,.25)}.plusBtn.off{background:rgba(255,255,255,.18);color:#fff;font-size:16px}.plusBtn.off:hover,.plusWrap.open .plusBtn.off{transform:scale(1.12);box-shadow:none}.plusMenu{position:absolute;right:0;top:46px;min-width:220px;padding:8px;border-radius:18px;background:#1a0b66;border:1px solid var(--glass-b);box-shadow:0 18px 40px rgba(8,2,60,.45);opacity:0;transform:translateY(-8px) scale(.95);transform-origin:top right;pointer-events:none;transition:opacity .25s ease,transform .3s var(--pop);z-index:60;text-align:left}.plusMenu::before{content:'';position:absolute;top:-12px;left:0;right:0;height:12px}.plusWrap:hover .plusMenu,.plusWrap:focus-within .plusMenu,.plusWrap.open .plusMenu{opacity:1;transform:none;pointer-events:auto}.plusMenu a,.plusMenu span{display:block;padding:11px 14px;border-radius:12px;color:#fff;text-decoration:none;font-weight:600;font-size:14px;transition:background .2s ease}.plusMenu span{color:var(--muted);font-weight:400;font-size:13px}.plusMenu a:hover{background:rgba(255,255,255,.14)}</style>`);
function logo(sub){ return `<a class='logo' href='index.html' aria-label='Stay home page' style='color:inherit;text-decoration:none;cursor:pointer'>${CHAIR(52)}<div><b>stay<i>.</i>here</b>${sub?`<div class='muted' style='font-size:12px'>${sub}</div>`:''}</div></a>`; }
const esc = s => { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; };
(function(){
  async function plusIcon(){
    const pin = sessionStorage.getItem('companyPin');
    const bar = document.querySelector('.topbar');
    if(!pin || !bar || !window.supabase || typeof SUPABASE_URL === 'undefined') return;
    const host = bar.lastElementChild;
    if(!host || host.tagName !== 'DIV') return;
    const s = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const {data, error} = await s.rpc('company_settings_status', {p_pin: pin});
    if(error || !data) return;
    const ok = !!data.allowed;
    const w = document.createElement('div');
    w.className = 'plusWrap';
    w.innerHTML = `<button class='plusBtn${ok?'':' off'}' type='button' aria-label='Plus menu'>${ok?'+':'\u{1F512}'}</button><div class='plusMenu'>${ok?`<a href='settings.html'>Settings</a><a href='plans.html'>Your plan</a>`:`<span>Settings come with the Plus plan</span><a href='plans.html'>See plans</a>`}</div>`;
    w.querySelector('button').onclick = () => w.classList.toggle('open');
    host.insertBefore(w, host.firstChild);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', plusIcon); else plusIcon();
})();
