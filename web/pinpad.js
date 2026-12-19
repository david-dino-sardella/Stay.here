/* One look and feel for every PIN pad. Visual only: each page keeps its own key handling. */
(function(){
const css=`
.keys{grid-template-columns:repeat(3,76px)!important;justify-content:center;gap:16px 24px!important;margin-top:20px}
.keys button{position:relative;width:76px;height:76px;min-height:0;padding:0!important;border-radius:50%!important;font:500 28px/1 'Geologica',system-ui,sans-serif;color:#fff!important;border:1.5px solid rgba(255,255,255,.6)!important;background:radial-gradient(circle closest-side,rgba(255,255,255,.07) 55%,rgba(255,255,255,.15) 78%,rgba(255,255,255,.42))!important;box-shadow:none!important;touch-action:manipulation;user-select:none;-webkit-user-select:none;transition:transform .3s cubic-bezier(.34,1.8,.5,1),background .2s,color .2s,border-color .2s!important}
@media (hover:hover){.keys button:hover{transform:scale(1.08);border-color:#fff!important}}
.keys button.hit,.keys button:active{background:var(--lime,#D4FF00)!important;border-color:var(--lime,#D4FF00)!important;color:#0E0725!important;transform:scale(.9)}
.keys button.hit::after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid var(--lime,#D4FF00);animation:kring .45s ease-out both}
@keyframes kring{to{transform:scale(1.45);opacity:0}}
.keys button[data-k='✓'],.keys button[data-k2='✓']{background:radial-gradient(circle closest-side,#D4FF00 70%,#EEFF8A)!important;border-color:#F4FFB0!important;color:#0E0725!important}
.keys button[data-k='✓'].hit,.keys button[data-k2='✓'].hit{background:#fff!important}
.keys button[data-k='<']{font-size:0}.keys button[data-k='<']::before{content:'⌫';font-size:27px}
.keys button[data-k='⌫'],.keys button[data-k2='⌫'],.keys button[data-k='<'],.keys button[data-k='⌫']:hover,.keys button[data-k2='⌫']:hover,.keys button[data-k='<']:hover,.keys button[data-k='⌫'].hit,.keys button[data-k2='⌫'].hit,.keys button[data-k='<'].hit,.keys button[data-k='⌫']:active,.keys button[data-k2='⌫']:active,.keys button[data-k='<']:active,.keys button[data-k='⌫']:focus,.keys button[data-k2='⌫']:focus,.keys button[data-k='<']:focus{background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;outline:none!important;font-size:0!important;color:#fff!important;display:flex;align-items:center;justify-content:center}
.keys button[data-k='⌫']::before,.keys button[data-k2='⌫']::before,.keys button[data-k='<']::before{content:''!important;display:block;width:34px;height:34px;font-size:0!important;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'><path d='M8.5 4.5H20a1.5 1.5 0 011.5 1.5v12a1.5 1.5 0 01-1.5 1.5H8.5L2 12z'/><path d='M11.2 9.4l4.6 4.6M15.8 9.4l-4.6 4.6'/></svg>") center/contain no-repeat}
.keys button[data-k='⌫'].hit::after,.keys button[data-k2='⌫'].hit::after,.keys button[data-k='<'].hit::after{display:none!important}
.dots{gap:20px!important;align-items:center}
.dots span{width:18px!important;height:18px!important;border:0!important;background:#1c0b72!important;box-shadow:inset 0 3px 4px rgba(0,0,0,.55),0 1px 0 rgba(255,255,255,.4)}
.dots span.f{background:radial-gradient(circle at 35% 30%,#F3FF85,#D4FF00 55%,#93B300)!important;box-shadow:inset 0 -2px 3px rgba(0,0,0,.25),0 2px 3px rgba(8,2,60,.5)}
.dots span.f.new{animation:dpop .35s cubic-bezier(.34,1.45,.5,1)}
@keyframes dpop{0%{transform:scale(.4)}60%{transform:scale(1.55)}100%{transform:scale(1.15)}}
.dots.pinbad span{border-color:#FF4D6D!important;background:#FF4D6D!important}
.forgot{text-align:center}.flink{display:block;margin:20px auto 0;text-align:center}
@media (max-height:700px){.keys{grid-template-columns:repeat(3,64px)!important;gap:10px 22px!important}.keys button{width:64px;height:64px;font-size:23px}}
@media (prefers-reduced-motion:reduce){.keys button,.keys button::after,.dots,.dots span{animation:none!important;transition:none!important}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
const pad=()=>document.querySelector('.keys'),dots=()=>document.querySelector('.dots');
const visible=el=>el&&el.offsetParent!==null;
function hit(b){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');clearTimeout(b._h);b._h=setTimeout(()=>b.classList.remove('hit'),260)}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.keys button');if(!b)return;hit(b);if(navigator.vibrate)navigator.vibrate(10)},true);
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!visible(pad())||/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||''))return;
  const names={Backspace:['⌫','<'],Enter:['✓'],Escape:['C']}[e.key]||[e.key];
  const b=[...pad().querySelectorAll('button')].find(x=>names.includes(x.dataset.k||x.dataset.k2));if(b)hit(b);
},true);
function wrong(){const d=dots();if(!visible(d)||d.classList.contains('mbad')||d.classList.contains('pinbad')||Date.now()-(d._bad||0)<900)return;d._bad=Date.now();d.classList.add('pinbad');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)d.animate([0,-14,14,-14,14,0].map(x=>({transform:`translateX(${x}px)`})),400);if(navigator.vibrate)navigator.vibrate([30,40,30]);setTimeout(()=>d.classList.remove('pinbad'),450)}
window.pinWrong=wrong;
function start(){
  let filled=0;
  new MutationObserver(list=>{
    for(const m of list){
      if(m.type==='attributes'){const t=m.target;if(t.classList.contains('mbad')&&dots())dots()._bad=Date.now();continue}
      for(const n of m.addedNodes)if(n.nodeType===1&&n.classList.contains('err'))wrong();
    }
    const d=dots();if(!d)return;const on=d.querySelectorAll('span.f');if(on.length>filled)on[on.length-1].classList.add('new');filled=on.length;
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
}
if(document.body)start();else addEventListener('DOMContentLoaded',start);
})();
