(function(){
  if(window.friendlyError) return;
  const RULES = [
    [/contact_required/i, 'Please add an email address or a phone number so we can find your card.'],
    [/members_business_phone_key|phone.*(already|duplicate)/i, 'This phone number is already registered with this business. Use "Insert card code" to open the existing card, or ask the staff to find it.'],
    [/members_business_email_key|email.*(already|duplicate)/i, 'This email address is already registered with this business.'],
    [/visits_card_day_seq_key/i, 'This visit could not be saved. Please try again.'],
    [/visits_source_check/i, 'This visit could not be saved. Please try again.'],
    [/pin.*(already|duplicate|unique|in use)|(staff|admin).*pin.*key|duplicate key.*pin/i, 'This PIN is already in use. Please choose a different one.'],
    [/slug.*key|businesses_slug/i, 'A business with this name or link already exists. Please choose a different one.'],
    [/duplicate key value|unique constraint/i, 'This already exists. Please use a different value.'],
    [/violates check constraint/i, 'One of the values is not allowed. Please check the fields and try again.'],
    [/violates foreign key constraint/i, 'This item is linked to other data and cannot be changed right now.'],
    [/null value in column|violates not-null/i, 'Please fill in all the required fields.'],
    [/invalid input syntax/i, 'One of the values is not in the right format. Please check and try again.'],
    [/row-level security|permission denied|not authorized|not authorised/i, 'You do not have permission to do this.'],
    [/failed to fetch|networkerror|network request failed|load failed/i, 'No connection. Please check your internet and try again.'],
    [/timeout|timed out|statement timeout/i, 'This is taking too long. Please try again.'],
    [/function .* does not exist|could not find the function|schema cache/i, 'Something is not set up correctly yet. Please contact support.'],
    [/jwt|token.*expired/i, 'Your session has expired. Please sign in again.']
  ];
  window.friendlyError = function(msg){
    const t = String(msg == null ? '' : msg);
    for(const [re, out] of RULES){ if(re.test(t)) return out; }
    return null;
  };

  const OK_MS = 3500, ERR_MS = 5500, MAX = 3;
  const CSS = `
  .banner.ok,.banner.err{display:none!important}
  #stayToasts{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:10000;width:min(420px,calc(100vw - 28px));display:flex;flex-direction:column;gap:8px;pointer-events:none}
  .stoast{position:relative;overflow:hidden;display:flex;align-items:center;gap:11px;padding:12px 15px 14px;border-radius:16px;font-size:14px;font-weight:600;line-height:1.35;color:#fff;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;background:rgba(20,16,46,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.2);box-shadow:0 14px 34px rgba(0,0,0,.38);animation:stin .38s cubic-bezier(.34,1.45,.5,1) backwards}
  .stoast:active{cursor:grabbing}
  .stoast.err{background:#FF4D6D;border-color:rgba(255,255,255,.35)}
  .stoast.out{transition:transform .22s ease,opacity .22s ease;opacity:0}
  .stoast.back{transition:transform .25s cubic-bezier(.34,1.45,.5,1),opacity .2s ease}
  .stoast .sti{flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#D4FF00;color:#0E0725}
  .stoast.err .sti{background:#fff;color:#FF4D6D}
  .stoast .sti svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .stoast .stt{flex:1;min-width:0;overflow-wrap:anywhere}
  .stoast .stbar{position:absolute;left:0;right:0;bottom:0;height:3px;background:#D4FF00;transform-origin:left;transform:scaleX(1)}
  .stoast.err .stbar{background:rgba(255,255,255,.6)}
  @keyframes stin{from{opacity:0;transform:translateY(18px) scale(.94)}to{opacity:1;transform:none}}
  `;
  const ICON_OK = "<svg viewBox='0 0 24 24'><path d='M5 12.5l4.5 4.5L19 7.5'/></svg>";
  const ICON_ERR = "<svg viewBox='0 0 24 24'><path d='M12 6v7'/><path d='M12 18h.01'/></svg>";

  function box(){
    let b = document.getElementById('stayToasts');
    if(!b){ b = document.createElement('div'); b.id = 'stayToasts'; b.setAttribute('aria-live','polite'); document.body.appendChild(b); }
    return b;
  }
  function arm(el, ms){
    clearTimeout(el._t);
    const bar = el.querySelector('.stbar');
    if(bar){ bar.style.transition = 'none'; bar.style.transform = 'scaleX(1)'; void bar.offsetWidth; bar.style.transition = 'transform ' + ms + 'ms linear'; bar.style.transform = 'scaleX(0)'; }
    el._t = setTimeout(() => dismiss(el, 'down'), ms);
  }
  function pause(el){
    clearTimeout(el._t);
    const bar = el.querySelector('.stbar');
    if(bar){ bar.style.transition = 'none'; bar.style.transform = 'scaleX(1)'; }
  }
  function dismiss(el, dir){
    if(el._gone) return; el._gone = true; clearTimeout(el._t);
    el.classList.remove('back'); el.classList.add('out');
    el.style.transform = dir === 'left' ? 'translateX(-120%)' : dir === 'right' ? 'translateX(120%)' : 'translateY(140%)';
    setTimeout(() => el.remove(), 240);
  }
  function drag(el, ms){
    let sx = 0, sy = 0, dx = 0, dy = 0, on = false;
    el.addEventListener('pointerdown', e => { on = true; sx = e.clientX; sy = e.clientY; dx = dy = 0; el.classList.remove('back'); pause(el); try{ el.setPointerCapture(e.pointerId); }catch(_){} });
    el.addEventListener('pointermove', e => {
      if(!on) return;
      dx = e.clientX - sx; dy = e.clientY - sy; if(dy < 0) dy = dy / 5;
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      el.style.opacity = String(Math.max(.25, 1 - Math.max(Math.abs(dx) / 260, dy / 140)));
    });
    const end = () => {
      if(!on) return; on = false;
      if(Math.abs(dx) > 70) return dismiss(el, dx < 0 ? 'left' : 'right');
      if(dy > 40) return dismiss(el, 'down');
      el.classList.add('back'); el.style.transform = ''; el.style.opacity = '';
      arm(el, 2500);
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('mouseenter', () => { if(!on) pause(el); });
    el.addEventListener('mouseleave', () => { if(!on && !el._gone) arm(el, 2000); });
  }
  function show(text, type){
    type = type === 'err' ? 'err' : 'ok';
    const b = box();
    const dup = Array.from(b.children).find(n => n.dataset.t === text && n.dataset.k === type && !n._gone);
    const ms = type === 'err' ? ERR_MS : OK_MS;
    if(dup){ arm(dup, ms); return; }
    const el = document.createElement('div');
    el.className = 'stoast ' + type;
    el.dataset.t = text; el.dataset.k = type;
    el.setAttribute('role', type === 'err' ? 'alert' : 'status');
    el.innerHTML = "<span class='sti'>" + (type === 'err' ? ICON_ERR : ICON_OK) + "</span><span class='stt'></span><i class='stbar'></i>";
    el.querySelector('.stt').textContent = text;
    b.appendChild(el);
    while(b.children.length > MAX) b.firstElementChild.remove();
    drag(el, ms);
    arm(el, ms);
  }
  window.stayToast = show;

  function fix(el){
    const t = (el.textContent || '').trim();
    if(!t) return;
    const f = window.friendlyError(t);
    if(f && f !== t) el.textContent = f;
  }
  let busy = false;
  function scan(){
    if(busy) return; busy = true;
    document.querySelectorAll('.error,.toast').forEach(fix);
    document.querySelectorAll('.banner.ok,.banner.err').forEach(el => {
      if(el.closest('#stayToasts')) return;
      fix(el);
      const t = (el.textContent || '').trim();
      if(!t) return;
      show(t, el.classList.contains('err') ? 'err' : 'ok');
      el.textContent = '';
    });
    busy = false;
  }
  function start(){
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    scan();
    new MutationObserver(scan).observe(document.body, {childList:true, subtree:true, characterData:true});
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
