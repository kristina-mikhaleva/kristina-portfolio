export const avatarMarkup = "<style>#about.about-with-avatar{grid-template-columns:minmax(260px,.8fr) minmax(0,1.2fr);max-width:var(--max,1320px);gap:clamp(30px,5vw,75px)}.portfolio-avatar{aspect-ratio:1;width:100%;max-width:430px;align-self:start;position:sticky;top:130px;overflow:hidden;border-radius:28px;background:#fff}.portfolio-avatar svg{display:block;width:100%;height:auto}.portfolio-avatar:focus-visible{outline:3px solid #687d00;outline-offset:5px}@media(max-width:900px){#about.about-with-avatar{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:30px}}@media(max-width:700px){#about.about-with-avatar{grid-template-columns:minmax(0,1fr);gap:28px}.portfolio-avatar{position:relative;top:auto;max-width:360px;justify-self:center}}</style><div class=\"portfolio-avatar\" role=\"img\" aria-label=\"Аватар Кристины Михалевой\" tabindex=\"0\"><svg viewBox=\"0 0 1254 1254\" aria-hidden=\"true\"><defs>\n<clipPath id=\"av-eyeL\"><path d=\"M411 493 C451 449 516 446 550 491 C563 509 571 529 574 545 C539 569 503 576 465 565 C433 557 414 532 411 493Z\"/></clipPath>\n<clipPath id=\"av-eyeR\"><path d=\"M684 546 C690 515 712 479 745 465 C783 450 827 466 849 492 C848 528 829 554 799 565 C760 578 716 568 684 546Z\"/></clipPath>\n<radialGradient id=\"av-iris\" cx=\"50%\" cy=\"35%\" r=\"70%\"><stop stop-color=\"#422016\"/><stop offset=\".62\" stop-color=\"#653c2b\"/><stop offset=\"1\" stop-color=\"#2a150f\"/></radialGradient>\n<radialGradient id=\"av-pupil\"><stop stop-color=\"#1b0d09\"/><stop offset=\"1\" stop-color=\"#28120d\"/></radialGradient>\n<linearGradient id=\"av-shade\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#30150e\" stop-opacity=\".24\"/><stop offset=\".5\" stop-color=\"#30150e\" stop-opacity=\"0\"/></linearGradient>\n</defs><g id=\"avatar-portrait\"><image href=\"avatar-base-white.png\" width=\"1254\" height=\"1254\"/>\n<g clip-path=\"url(#av-eyeL)\"><g class=\"avatar-iris\" data-cx=\"490\"><ellipse cx=\"490\" cy=\"502\" rx=\"62\" ry=\"77\" fill=\"url(#av-iris)\"/><ellipse cx=\"490\" cy=\"489\" rx=\"43\" ry=\"59\" fill=\"url(#av-pupil)\"/><ellipse cx=\"473\" cy=\"469\" rx=\"12\" ry=\"16\" fill=\"#fff3e0\" opacity=\".88\"/><circle cx=\"510\" cy=\"525\" r=\"5\" fill=\"#e5bb92\" opacity=\".5\"/></g><path d=\"M410 455H580V560H410Z\" fill=\"url(#av-shade)\"/></g>\n<g clip-path=\"url(#av-eyeR)\"><g class=\"avatar-iris\" data-cx=\"766\"><ellipse cx=\"766\" cy=\"502\" rx=\"62\" ry=\"77\" fill=\"url(#av-iris)\"/><ellipse cx=\"766\" cy=\"489\" rx=\"43\" ry=\"59\" fill=\"url(#av-pupil)\"/><ellipse cx=\"749\" cy=\"469\" rx=\"12\" ry=\"16\" fill=\"#fff3e0\" opacity=\".88\"/><circle cx=\"786\" cy=\"525\" r=\"5\" fill=\"#e5bb92\" opacity=\".5\"/></g><path d=\"M680 455H855V560H680Z\" fill=\"url(#av-shade)\"/></g></g></svg></div>";
export function initAvatar(){
 const stage=document.querySelector('.portfolio-avatar');if(!stage)return;
 const portrait=stage.querySelector('#avatar-portrait'),eyes=[...stage.querySelectorAll('.avatar-iris')];
 const desktop=matchMedia('(hover:hover) and (pointer:fine)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let x=0,y=0,tx=0,ty=0,raf=0,last=0,visible=false,played=false,cycleStart=null,touchStart=null;
 function render(){
  eyes.forEach(eye=>eye.setAttribute('transform',`translate(${(x*23).toFixed(3)} ${(y*16).toFixed(3)})`));
  portrait.setAttribute('transform',`translate(${(x*2).toFixed(3)} ${(y*1.5).toFixed(3)}) rotate(${(x*.9).toFixed(3)} 630 900)`);
 }
 function start(){if(!raf&&visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick);}
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;cycleStart=null;tx=ty=x=y=0;render();}
 function tick(t){
  raf=0;const dt=last?Math.min((t-last)/1000,.05):1/60;last=t;
  if(cycleStart!==null){
   const progress=Math.min(1,Math.max(0,(t-cycleStart)/2600));
   tx=.72*Math.sin(progress*2*Math.PI)*Math.sin(progress*Math.PI);ty=-.16*Math.sin(progress*Math.PI);
   if(progress===1){cycleStart=null;tx=ty=0;}
  }
  const f=1-Math.exp(-dt*10);x+=(tx-x)*f;y+=(ty-y)*f;
  if(Math.abs(tx-x)+Math.abs(ty-y)<.001){x=tx;y=ty;}
  render();if(cycleStart!==null||x!==tx||y!==ty)start();else last=0;
 }
 function play(){if(desktop.matches||reduced.matches||!visible||document.hidden||cycleStart!==null)return;cycleStart=performance.now();played=true;start();}
 function reset(){cycleStart=null;tx=ty=0;start();}
 function accessibility(){stage.setAttribute('role',desktop.matches?'img':'button');stage.setAttribute('aria-label',desktop.matches?'Аватар Кристины Михалевой':'Аватар Кристины Михалевой. Нажмите, чтобы повторить движение взгляда.');}
 accessibility();
 window.addEventListener('pointermove',e=>{if(!desktop.matches||reduced.matches||!visible||e.pointerType!=='mouse')return;const r=stage.getBoundingClientRect(),dx=(e.clientX-r.left-r.width*.5)/(r.width*.6),dy=(e.clientY-r.top-r.height*.42)/(r.height*.6),length=Math.hypot(dx,dy);tx=length>1?dx/length:dx;ty=length>1?dy/length:dy;start();},{passive:true});
 stage.addEventListener('pointerdown',e=>{touchStart={x:e.clientX,y:e.clientY,t:performance.now()};},{passive:true});
 stage.addEventListener('pointerup',e=>{if(touchStart&&Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y)<12&&performance.now()-touchStart.t<600)play();touchStart=null;},{passive:true});
 stage.addEventListener('pointercancel',()=>{touchStart=null;},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{if(desktop.matches)reset();});window.addEventListener('blur',stop);
 desktop.addEventListener('change',()=>{stop();accessibility();if(!desktop.matches&&!played)play();});
 reduced.addEventListener('change',()=>{stop();if(!reduced.matches&&!desktop.matches&&!played)play();});
 new IntersectionObserver(entries=>{const entry=entries[0];visible=entry.isIntersecting&&entry.intersectionRatio>=.35;if(visible){if(!desktop.matches&&!played)play();}else stop();},{threshold:[0,.35]}).observe(stage);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 stage.addEventListener('keydown',e=>{if(!desktop.matches&&(e.key==='Enter'||e.key===' ')){e.preventDefault();play();return;}if(!desktop.matches||reduced.matches)return;const dirs={ArrowLeft:[-.9,0],ArrowRight:[.9,0],ArrowUp:[0,-.9],ArrowDown:[0,.9],Escape:[0,0]};if(dirs[e.key]){e.preventDefault();[tx,ty]=dirs[e.key];start();}});
 stage.addEventListener('blur',()=>{if(desktop.matches)reset();});
}
