const CHAIR = (h=28) => `<img class='chairimg' src='nohere-4x%20.png' alt='' style='height:${h}px;width:auto;flex:none;display:block'>`;
document.head.insertAdjacentHTML('beforeend', `<style>.slot.on .chairimg{filter:brightness(0) saturate(100%) invert(10%) sepia(60%) saturate(4000%) hue-rotate(250deg)}</style>`);
function logo(sub){ return `<a class='logo' href='index.html' aria-label='Stay home page' style='color:inherit;text-decoration:none;cursor:pointer'>${CHAIR(52)}<div><b>stay<i>.</i>here</b>${sub?`<div class='muted' style='font-size:12px'>${sub}</div>`:''}</div></a>`; }
const esc = s => { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; };
