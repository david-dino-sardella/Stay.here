/* Shimmering placeholder shown while a page fetches its first data. Load right after supabase-js. */
(function(){
  const LOAD = ['owner_apply_due','owner_overview','owner_business','owner_control_get','company_overview','company_admin_overview_period','company_plans','company_card_get','customer_business_info'];
  if(!window.supabase) return;
  let pending = 0, shown = false, finished = false, hideT, safety;
  const css = `body.skl .skhost>:not(#skel){display:none!important}
#skel{width:100%;max-width:900px;margin:0 auto;padding:4px 0 24px;display:flex;flex-direction:column;gap:14px;box-sizing:border-box}
#skel i{display:block;border-radius:18px;background:linear-gradient(110deg,rgba(255,255,255,.09) 30%,rgba(255,255,255,.22) 45%,rgba(212,255,0,.2) 52%,rgba(255,255,255,.09) 66%);background-size:250% 100%;animation:skel 1.5s linear infinite}
#skel .skr{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
@media(min-width:700px){#skel .skr{grid-template-columns:repeat(4,1fr)}}
@keyframes skel{from{background-position:120% 0}to{background-position:-130% 0}}
@media(prefers-reduced-motion:reduce){#skel i{animation:none}}`;
  const box = h => `<i style='height:${h}px'></i>`;
  function show(){
    if(shown || finished || !document.body) return;
    shown = true;
    const host = document.querySelector('.wrap') || document.body;
    host.classList.add('skhost');
    const el = document.createElement('div');
    el.id = 'skel'; el.setAttribute('role','status'); el.setAttribute('aria-label','Loading');
    el.innerHTML = `<i style='height:30px;width:45%;border-radius:10px'></i><div class='skr'>${box(92).repeat(4)}</div>${box(220)}${box(110)}`;
    document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
    const top = host.querySelector(':scope>.topbar, :scope>#top');
    top ? top.after(el) : host.prepend(el);
    if(top) top.id = top.id || 'skTop';
    if(top) document.head.insertAdjacentHTML('beforeend', `<style>body.skl .skhost>#${top.id}{display:${getComputedStyle(top).display}!important}</style>`);
    document.body.classList.add('skl');
    safety = setTimeout(hide, 90000);
  }
  function hide(){
    finished = true; clearTimeout(safety);
    const el = document.getElementById('skel');
    if(el) el.remove();
    if(document.body) document.body.classList.remove('skl');
  }
  const make = window.supabase.createClient;
  window.supabase.createClient = (...args) => {
    const client = make(...args), rpc = client.rpc.bind(client);
    client.rpc = (name, params) => {
      if(finished || (!shown && !LOAD.includes(name))) return rpc(name, params);
      pending++; clearTimeout(hideT); show();
      // hidden only after things stay quiet, so chains of requests don't flicker
      return Promise.resolve(rpc(name, params)).finally(() => { if(!--pending) hideT = setTimeout(hide, 150); });
    };
    return client;
  };
})();
