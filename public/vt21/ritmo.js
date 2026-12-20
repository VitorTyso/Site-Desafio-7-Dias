(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),clamp=n=>Math.max(0,Math.min(1,n));
const items=[];
document.querySelectorAll('.orbita,.desenho,.retrato').forEach((box,i)=>{
 const count=[35,31,24,32,18][i],shapes=[];
 for(let k=0;k<count;k++){
 const a=k/count,angle=a*180;
 shapes.push([
 '<ellipse rx="94" ry="36" transform="rotate('+angle+') translate('+18*Math.sin(4*a*Math.PI)+' 0)"/>',
 '<ellipse rx="93" ry="17" transform="rotate('+angle+')"/>',
 '<circle r="'+(30+64*a)+'" cx="'+(29*(1-a))+'"/>',
 '<ellipse rx="60" ry="'+(11+42*a)+'" transform="translate('+(66*a-33)+' 0) rotate('+(125*a-55)+')"/>',
 '<ellipse rx="96" ry="58" transform="rotate('+angle+')"/>'
 ][i]);
 }
 box.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="-115 -115 230 230" fill="none" stroke="currentColor" stroke-width="'+(i===4?.47:1)+'"><g>'+shapes.join('')+'</g></svg>');
 items.push({ref:i===0?box.closest('article'):box,g:box.querySelector('g'),i});
});
let pending=false;
function paint(){
 pending=false;
 const h=innerHeight;
 for(const {ref,g,i} of items){
 const r=ref.getBoundingClientRect();
 if(r.bottom<0||r.top>h)continue;
 const t=clamp((h-r.top)/(h+r.height));
 g.setAttribute('transform','rotate('+(reduce.matches?0:(t-.5)*[220,108,-150,76,125][i])+')');
 }
}
function request(){if(!pending){pending=true;requestAnimationFrame(paint)}}
if(items.length){addEventListener('scroll',request,{passive:true});addEventListener('resize',request);reduce.addEventListener('change',request);paint()}
if(!reduce.matches&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('espera');io.unobserve(e.target)}}),{rootMargin:'0px 0px 4% 0px'});
 document.querySelectorAll('.leitura p,.passo,.lista a,#sobre h2,#sobre p,.pratica h2,.pratica p,.produto+.texto p,.produto+.texto h2').forEach(el=>{
 if(el.getBoundingClientRect().top>innerHeight){el.classList.add('entrada','espera');io.observe(el)}
 });
}
})();
