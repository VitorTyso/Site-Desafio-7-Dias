if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const appear=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revelar');appear.unobserve(e.target)}}));
 document.querySelectorAll('.trio article,#cursos,#sobre,.pratica').forEach(el=>appear.observe(el))
}
const choices=[...document.querySelectorAll('.seletor button')],scenes=[...document.querySelectorAll('.instante')];
choices.forEach((button,index)=>button.addEventListener('click',()=>{
 choices.forEach((option,i)=>{option.setAttribute('aria-pressed',String(i===index));scenes[i].hidden=i!==index});
}));
(()=>{
 const track=document.querySelector('.vitrine');if(!track)return;
 const books=[...track.children],dots=[...document.querySelectorAll('.controle [data-n]')];
 const small=matchMedia('(max-width:850px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,frame,settle,auto=false;
 const art=[
 i=>'<path d="M-98 '+(-87+i*4)+' Q-35 '+(-87+i*4)+' -17 '+(-34+i*1.5)+' M17 '+(-34+i*1.5)+' Q35 '+(-87+i*4)+' 98 '+(-87+i*4)+'"/>',
 i=>'<ellipse rx="93" ry="24" transform="rotate('+i*4+')"/>',
 i=>'<circle cx="'+(i*.6)+'" cy="'+(-i*.7)+'" r="'+(97-i*2.04)+'"/>',
 i=>'<path transform="translate('+(-79+i*3.6)+' 0)" d="M0 82V-38L36 -77V44L0 82" />',
 i=>'<ellipse rx="61" ry="40" transform="rotate('+i*8+') translate(35 0)"/>'
 ];
 function select(n,scroll=true){
  current=(n+books.length)%books.length;
  const resumo=document.getElementById('resumo');
  if(resumo.textContent!==books[current].dataset.resumo) resumo.textContent=books[current].dataset.resumo;
  books.forEach((el,i)=>{el.classList.toggle('ativa',current===i);dots[i].setAttribute('aria-pressed',String(current===i))});
  if(scroll&&small.matches){
   const el=books[current];
   auto=true;clearTimeout(settle);settle=setTimeout(()=>auto=false,650);
   track.scrollTo({left:el.offsetLeft-track.offsetLeft-(track.clientWidth-el.offsetWidth)/2,behavior:reduce.matches?'instant':'smooth'});
  }
 }
 books.forEach((el,i)=>{
  el.querySelector('g').innerHTML=Array.from({length:45},(_,k)=>art[i](k)).join('');
  const mini=el.querySelector('svg').cloneNode(true);dots[i].append(mini);
  dots[i].onclick=()=>select(i);
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!small.matches)select(i,false)});
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))select(i)});
  el.addEventListener('click',e=>{if(current!==i&&!e.ctrlKey&&!e.metaKey){e.preventDefault();select(i)}});
 });
 document.querySelector('#anterior').onclick=()=>select(current-1);
 document.querySelector('#seguinte').onclick=()=>select(current+1);
 track.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1));books[current].focus({preventScroll:true})}});
 track.addEventListener('pointerdown',()=>auto=false);
 track.addEventListener('scroll',()=>{
  if(auto||!small.matches)return;
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   if(!auto)select(Math.max(0,Math.min(4,Math.round(track.scrollLeft/(books[1].offsetLeft-books[0].offsetLeft)))),false)
  });
 },{passive:true});
 track.addEventListener('wheel',e=>{
  if(small.matches||Math.abs(e.deltaX)<Math.abs(e.deltaY)||Math.abs(e.deltaX)<2)return;
  e.preventDefault();if(auto)return;
  select(current+Math.sign(e.deltaX));auto=true;clearTimeout(settle);settle=setTimeout(()=>auto=false,320)
 },{passive:false});
 small.addEventListener('change',()=>select(current));
 select(0,false);
})();
