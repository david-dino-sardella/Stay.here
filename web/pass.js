const PASS_ICONS=[['⭐','star favorite'],['❤️','heart love'],['☕','coffee cafe'],['🍕','pizza food'],['🍦','ice cream'],['🍩','donut sweet'],['🍔','burger food'],['🎟️','ticket entry'],['🎈','balloon party'],['🐾','paw pet'],['🎁','gift'],['👑','crown vip'],['⚡','bolt energy'],['🔥','fire'],['🌿','leaf green'],['😀','smile happy'],['🎵','music'],['⚽','ball sport'],['🧸','teddy toy kids'],['🚀','rocket'],['🎮','game'],['🏆','trophy'],['💎','diamond'],['🌸','flower'],['🦄','unicorn'],['💈','barber'],['✂️','scissors hair'],['🏊','swim pool']];
function detectWallet(){const u=navigator.userAgent||'';if(/android/i.test(u))return 'google';if(/iPhone|iPad|iPod/i.test(u)||(/Macintosh/i.test(u)&&navigator.maxTouchPoints>1))return 'apple';return 'both'}
(function(){document.head.insertAdjacentHTML('beforeend','<style>'+`.pass{width:100%;max-width:350px;margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.35);font-family:-apple-system,'SF Pro Text','Segoe UI',Roboto,system-ui,sans-serif;position:relative;text-align:left}
.pass .ph{display:flex;align-items:center;gap:10px;padding:14px 16px}
.pass .pl{width:30px;height:30px;border-radius:7px;background:rgba(255,255,255,.22);overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px}
.pass .pl img{width:100%;height:100%;object-fit:contain}
.pass .pn{font-weight:600;font-size:15px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pass .pk{text-align:right}.pass .pk small,.pass .pf small{display:block;font-size:9px;letter-spacing:.06em;opacity:.75;font-weight:600;text-transform:uppercase}.pass .pk b{font-size:18px;font-weight:600}
.pass .pstrip{position:relative;aspect-ratio:1140/435;background-size:cover;background-position:center;background-color:rgba(0,0,0,.14)}
.pass .pgrid{position:absolute;inset:6% 4%;display:grid;gap:6px;container-type:size;grid-template-columns:repeat(var(--cols),1fr);grid-template-rows:repeat(var(--rows),1fr);place-items:center}
.pass .pst{--sz:min(calc(100cqw / var(--cols) - 8px),calc(100cqh / var(--rows) - 8px));width:var(--sz);height:var(--sz);border-radius:50%;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:calc(var(--sz) * .56);line-height:1;transition:background .25s ease,transform .3s cubic-bezier(.34,1.45,.5,1)}
.pass .pst.on{background:var(--sb)}.pass .pst.off{background:color-mix(in srgb,var(--so,#fff) 30%,transparent)}.pass .pst.off>*{opacity:.4}.pass .pst.fin{box-shadow:0 0 0 2px var(--sr,#fff)}
.pass .pst img{width:62%;height:62%;object-fit:contain}
.pass .pf{display:flex;gap:16px;padding:12px 16px}.pass .pf div{flex:1;min-width:0}.pass .pf span{font-size:15px;font-weight:500;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pass .pbc{padding:6px 16px 18px;display:flex;justify-content:center}.pass .pbc div{position:relative;background:#fff;border-radius:12px;padding:10px;display:flex;align-items:center;justify-content:center;width:132px;height:132px}.pass .pbc img{width:100%;height:100%;display:block}
.pass .qrc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;color:#14102e;font-weight:800;font-size:15px;line-height:1.05;letter-spacing:.04em;padding:4px 6px;border-radius:7px;text-align:center;box-shadow:0 0 0 3px #fff;font-family:system-ui,sans-serif}
.pass.g .pbc div .qrc{font-size:20px;padding:5px 8px}
.pass .qrph{width:100%;height:100%;border-radius:4px;background:repeating-conic-gradient(#14102e 0 25%,#fff 0 50%) 0 0/18px 18px}
.pass.g{border-radius:26px}.pass.g .ph{padding:16px 18px 6px}.pass.g .pl{border-radius:50%;width:34px;height:34px}.pass.g .gt{padding:4px 18px 14px}.pass.g .gt b{display:block;font-size:24px;font-weight:600;letter-spacing:-.01em}.pass.g .gt span{opacity:.8;font-size:13px}.pass.g .pstrip{margin:0 14px;border-radius:16px;overflow:hidden}.pass.g .pf{padding:14px 18px}.pass.g .pbc{padding:6px 18px 20px}.pass.g .pbc div{width:100%;max-width:190px;height:auto;aspect-ratio:1;border-radius:18px}
.wtag{font-size:11px;text-transform:uppercase;letter-spacing:.08em;text-align:center;opacity:.75;margin:14px 0 8px;font-weight:700}
@keyframes shine2{0%,60%{left:-60%}100%{left:140%}}
main .btn{position:relative;overflow:hidden;isolation:isolate;text-align:center;line-height:1.2;border:1px solid rgba(255,255,255,.5);background:linear-gradient(160deg,color-mix(in srgb,var(--a),#fff 40%),var(--a) 50%,color-mix(in srgb,var(--a),#000 16%));box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -3px 7px rgba(0,0,0,.14),0 3px 8px rgba(0,0,0,.3)}
main .btn::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:skewX(-20deg);animation:shine2 5.5s ease-in-out infinite;z-index:-1;pointer-events:none}
main .btn.ghost{background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(0,0,0,.3));border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 8px 20px rgba(0,0,0,.25)}
main .btn.ghost::after{display:none}
main .btn:disabled::after{animation:none}
main .tabs{box-shadow:inset 0 1px 0 rgba(255,255,255,.15)}
main .tabs button.on{background:linear-gradient(160deg,color-mix(in srgb,var(--a),#fff 40%),var(--a) 55%,color-mix(in srgb,var(--a),#000 16%))}
main .panel{box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 16px 40px rgba(0,0,0,.22)}
@media (min-width:900px){body{padding-top:max(48px,env(safe-area-inset-top))}main{max-width:480px}}
@media (prefers-reduced-motion:reduce){main .btn::after{animation:none!important}}`+'</style>')})();
function pe(s){const d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
function pcol(c,f){return /^#[0-9a-f]{6}$/i.test(c||'')?c:f}
function pdata(s){return typeof s==='string'&&s.indexOf('data:image/')===0&&!/[^A-Za-z0-9+/=:;,.-]/.test(s)}
function pico(i){return pdata(i)?`<img src='${i}' alt=''>`:`<span>${pe(i||'⭐')}</span>`}
function passHTML(o){
  const need=Math.max(1,o.need|0),filled=Math.max(0,Math.min(o.filled|0,need));
  const per=need<=10?5:need<=21?7:10,rows=Math.ceil(need/per),cols=Math.min(per,need);
  const c=pcol(o.color,'#481dff'),t=pcol(o.text,'#ffffff'),sb=pcol(o.stampBg,'#c080ff');
  let st='';for(let i=0;i<need;i++){const fin=i===need-1,ic=fin&&o.finalIcon?o.finalIcon:o.icon;st+=`<div class='pst ${i<filled?'on':'off'}${fin?' fin':''}${o.fresh&&i===filled-1?' new':''}'>${pico(ic)}</div>`}
  const strip=`<div class='pstrip'${pdata(o.bg)?` style='background-image:url(${o.bg})'`:''}><div class='pgrid' style='--rows:${rows};--cols:${cols};--sb:${sb};--so:${pcol(o.stampOff,'#ffffff')};--sr:${pcol(o.stampRing,'#ffffff')}'>${st}</div></div>`;
  const logo=pdata(o.logo)||(o.logo&&/^https?:/.test(o.logo)&&!/[^A-Za-z0-9+/=:;,.?&%_~#-]/.test(o.logo))?`<img src='${o.logo}' alt=''>`:pe((o.name||'?').trim().charAt(0).toUpperCase());
  const qr=o.qr?`<img src='${o.qr}' alt='QR code'>`:`<div class='qrph'></div>`;
  const digits=String(o.code||'').replace(/\D/g,''),half=Math.ceil(digits.length/2);
  const cb=o.qr&&digits.length>=4?`<span class='qrc'>${pe(digits.slice(0,half))}<br>${pe(digits.slice(half))}</span>`:'';
  const bc=`<div class='pbc'><div>${qr}${cb}</div></div>`;
  const base=`background:${c};color:${t}`;
  if(o.platform==='google'){
    return `<div class='pass g' style='${base}'><div class='ph'><div class='pl'>${logo}</div><div class='pn'>${pe(o.name)}</div></div><div class='gt'><b>${pe(o.label||'Loyalty card')}</b><span>${filled} of ${need} stamps</span></div>${strip}<div class='pf'><div><small>Reward</small><span>${pe(o.reward)}</span></div><div><small>${o.holder?'Name':'Card'}</small><span>${pe(o.holder||o.label||'')}</span></div></div>${bc}</div>`;
  }
  return `<div class='pass' style='${base}'><div class='ph'><div class='pl'>${logo}</div><div class='pn'>${pe(o.name)}</div><div class='pk'><small>Stamps</small><b>${filled}/${need}</b></div></div>${strip}<div class='pf'><div><small>Reward</small><span>${pe(o.reward)}</span></div><div><small>${o.holder?'Name':'Card'}</small><span>${pe(o.holder||o.label||'')}</span></div></div>${bc}</div>`;
}
