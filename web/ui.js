const CHAIR = (h=28) => `<img class='chairimg' src='chairpurplenohere-4x.jpg' alt='' style='height:${h}px;width:auto;flex:none;display:block'>`;
document.head.insertAdjacentHTML('beforeend', `<style>.chairimg{filter:invert(1) grayscale(1) brightness(1.4);mix-blend-mode:screen}.slot.on .chairimg{filter:none;mix-blend-mode:multiply}</style>`);
function logo(sub){ return `<a class='logo' href='index.html' aria-label='Stay home page' style='color:inherit;text-decoration:none;cursor:pointer'>${CHAIR(52)}<div><b>stay<i>.</i>here</b>${sub?`<div class='muted' style='font-size:12px'>${sub}</div>`:''}</div></a>`; }
const esc = s => { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; };
