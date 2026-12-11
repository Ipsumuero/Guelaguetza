(()=>{
const h=document.documentElement,q=new URLSearchParams(location.search),f=+q.get('f')||0;
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const etapa=n=>h.dataset.etapa=n;
if(f){h.classList.add('congelado');etapa(f)}
else if(quieto)etapa(3);
else{etapa(1);setTimeout(()=>etapa(2),900);setTimeout(()=>etapa(3),2100)}
/* luz que sigue al cursor */
const luz=[...document.querySelectorAll('[data-luz]')];
let lx=.25,ly=.2,tx=.25,ty=.2,mov=0;
const prof=()=>({1:.15,2:.55,3:1})[h.dataset.etapa]||1;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight;mov=performance.now()},{passive:true});
function pinta(t){
 if(!f&&!quieto&&t-mov>2500){tx=.5+Math.cos(t/2600)*.35;ty=.3+Math.sin(t/3100)*.2}
 lx+=(tx-lx)*.06;ly+=(ty-ly)*.06;
 const dx=(.5-lx)*2,dy=(.5-ly)*2,p=prof();
 for(const el of luz){const k=+el.dataset.luz*p;el.setAttribute('transform',`translate(${(dx*k+ (k>0?k*.5:k*.5)).toFixed(1)} ${(dy*k+(k>0?k*.6:k*.6)).toFixed(1)})`)}
 if(!f)requestAnimationFrame(pinta);
}
if(luz.length){if(f){lx=tx=.2;ly=ty=.15}requestAnimationFrame(pinta)}
/* pasillo de la G */
const pas=document.querySelector('.pasillo');
if(pas){
 const largo=+pas.dataset.largo,cosas=[...pas.querySelectorAll('[data-z]')],port=pas.querySelector('.portada'),fin=pas.querySelector('.final'),
  movil=matchMedia('(max-width:760px)').matches;
 const fijo={1:0,2:.42,3:.84}[f];
 function avanza(){
  const r=pas.getBoundingClientRect(),tot=pas.offsetHeight-innerHeight;
  let p=fijo!==undefined?fijo:Math.min(1,Math.max(0,-r.top/tot));
  if(quieto&&fijo===undefined)p=0;
  const cam=p*largo*.9;
  for(const el of cosas){
   const z=+el.dataset.z+cam-(movil?600:900),x=+(el.dataset.x||0)*(movil?.45:1),y=+(el.dataset.y||0)*(movil?.6:1);
   const op=z>500?Math.max(0,1-(z-500)/260):z<-4200?0:1;
   el.style.transform=`translate3d(${x}px,${y}px,${z}px)`+(el.classList.contains('cuadro')?' translate(-50%,-50%)':'');
   el.style.opacity=op;el.style.visibility=op<.01?'hidden':'visible';
  }
  port.style.opacity=Math.max(0,1-p*3.2);port.style.pointerEvents=p>.25?'none':'auto';
  fin.style.opacity=Math.max(0,(p-.7)*3.4);
 }
 avanza();if(fijo===undefined)addEventListener('scroll',()=>requestAnimationFrame(avanza),{passive:true});
}
})();
