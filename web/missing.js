/* Missing required join fields: small, non-intrusive dot + owner transparency */
(function(){
  if(window.__missingFieldsInit) return; window.__missingFieldsInit=true;
  const style=document.createElement('style');
  style.textContent=`
  .missdot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff4d6d;margin-left:7px;vertical-align:middle;cursor:help;box-shadow:0 0 0 3px rgba(255,77,109,.16)}
  .missdot:hover::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 7px);transform:translateX(-50%);background:#14102e;border:1px solid var(--glass-b);color:#fff;font-size:11px;font-weight:600;line-height:1.35;padding:7px 9px;border-radius:10px;white-space:nowrap;z-index:60;box-shadow:0 10px 24px rgba(0,0,0,.35)}
  .missdot{position:relative}
  .missnote{font-size:11px;color:rgba(255,255,255,.55);margin-top:4px}
  `;
  document.head.appendChild(style);
  function dot(n){
    const label=n===1?'1 field is missing':'2 fields are missing';
    return `<span class='missdot' data-tip='${label}. Please add it when possible — it is not required to use the card.'></span>`;
  }
  window.STAYmissing={
    admin(m){ return m.missing>0?dot(m.missing):''; },
    owner(m){ return m.missing>0?dot(m.missing):''; },
    dash(m){ return m.missing>0?dot(m.missing):''; }
  };
})();
