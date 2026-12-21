const byId=id=>document.getElementById(id);
const intentions=['tirar meu projeto do papel.','brincar com minha filha.','dormir mais cedo.','ler com calma.'];
let position=0;
byId('intent').setAttribute('aria-live','polite');
byId('next').onclick=()=>{
 position=(position+1)%intentions.length;
 byId('intent').textContent=intentions[position];
};
function switchScene(id,on,off,update){
 const btn=byId(id);
 btn.onclick=()=>{
  const active=btn.getAttribute('aria-pressed')!=='true';
  btn.setAttribute('aria-pressed',String(active));
  btn.textContent=active?on:off;
  update(active);
 };
}
const question=byId('reflection').textContent;
const demo=byId('exercicio'), toggle=byId('toggle');
function changePhone(){
 const calm=toggle.getAttribute('aria-checked')==='true';
 toggle.setAttribute('aria-checked',String(!calm));
 toggle.querySelector('b').textContent=calm?'OFF':'ON';
 byId('command').textContent=calm?'Restaurar tela':'Desplugue';
 demo.classList.toggle('calm',calm);demo.querySelector('.story small').textContent=calm?'Uma pausa':'Experimente';
 byId('reflection').textContent=calm?'Fique aqui por alguns segundos. Agora, com calma, a que você quer dedicar sua atenção?':question;
}
toggle.onclick=changePhone;
byId('phone').onclick=changePhone;
if('IntersectionObserver' in window){
 const arrival=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   demo.classList.add('visible');
   arrival.disconnect();
  }
 },{threshold:.25});
 arrival.observe(demo);
}
const steps=byId('steps'),original=steps.innerHTML;
switchScene('pause','Voltar ao automático','Inserir uma pausa',active=>{
 steps.innerHTML=active?'<li>O celular vibra.</li><li>Você quer conferir.</li><li><em>É urgente?</em></li><li>Você decide esperar.</li><li>A conversa continua.</li>':original;
});

// Animate only reading blocks crossing the lower edge, once per visit.
if ('IntersectionObserver' in window && window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) {
 const entrance = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   entrance.unobserve(entry.target);
   if (entry.boundingClientRect.top > window.innerHeight * .45) {
    entry.target.classList.add('rise-in');
   }
  }
 });
 const readingBlocks = [
  '.mirror h2', '.insight > div', '.sequence h2', '.thought h2', '.thought p',
  '.learn > div:first-child', '.learn article', '.focus .wrap > div',
  '.bio img', '.bio > div', '.ticket h2'
 ];
 for (const block of document.querySelectorAll(readingBlocks.join(','))) {
  if (block.getBoundingClientRect().top >= window.innerHeight) entrance.observe(block);
 }
}

