/* Missing required join fields: small, non-intrusive dot + owner transparency */
(function(){
  if(window.__missingFieldsInit) return; window.__missingFieldsInit=true;
  const style=document.createElement('style');
  style.textContent=`
  .missdot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff4d6d;margin-left:7px;vertical-align:middle;cursor:help;box-shadow:0 0 0 3px rgba(255,77,109,.16)}
  .missnote{font-size:11px;color:rgba(255,255,255,.55);margin-top:4px}
  `;
  document.head.appendChild(style);
  // Counts only fields the join page asks for and that the data actually includes.
  function count(m,f){
    if(!f||!m) return 0;
    return [['email',f.email!==false],['phone',f.phone!==false],['birthday',!!f.birthday]].filter(([k,on])=>on&&(k in m)&&!m[k]).length;
  }
  function dot(n){
    if(!n) return '';
    const label=n===1?'1 field is missing':n+' fields are missing';
    return `<span class='missdot' title='${label}. Please add it when possible. It is not required to use the card.'></span>`;
  }
  window.STAYmissing={ admin:(m,f)=>dot(count(m,f)), owner:(m,f)=>dot(count(m,f)), dash:(m,f)=>dot(count(m,f)) };
})();
