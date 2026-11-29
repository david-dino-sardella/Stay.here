const CHAIR = (size=28) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="currentColor"><path d="M18 6h22l4 28H14z"/><path d="M12 36h40c2 0 3 4 1 6H11c-2-2-1-6 1-6z"/><path d="M16 44l-4 14M48 44l4 14M30 44l-1 14" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`;
function logo(sub){
  return `<div class="logo">${CHAIR(40)}<div><b>stay<i>.</i>here</b>${sub?`<div class="muted" style="font-size:12px">${sub}</div>`:''}</div></div>`;
}
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));