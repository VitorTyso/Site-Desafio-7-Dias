const form=document.querySelector('#mensagem');
const submit=form.querySelector('button');
const statusText=form.querySelector('[role=status]');
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(submit.disabled)return;
 const data=new FormData(form);
 const message=data.get('mensagem').trim();
 if(!message){form.elements.mensagem.focus();statusText.textContent='Escreva sua mensagem.';return}
 submit.disabled=true;
 statusText.textContent='Enviando…';
 try{
  const result=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
  if(!result.ok)throw Error();
  form.reset();
  statusText.textContent='Mensagem enviada. Obrigado pelo contato!';
 }catch{statusText.textContent='Não foi possível confirmar o envio. Seu texto continua aqui. Tente novamente.'}
 finally{submit.disabled=false}
});
