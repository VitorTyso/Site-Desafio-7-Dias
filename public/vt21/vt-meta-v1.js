(() => {
  const page = document.currentScript.dataset.page;
  const products = {desplugue:'Workshop Desplugue',d7d:'Desafio 7 Dias',essencial:'De volta ao essencial',empresas:'Atenção nas Empresas',mentoria:'Mentoria'};
  const product = products[page];
  const eligible = page === 'index' || !!product;
  const pixel = '4635579593356743';
  const key = 'vt-meta-choice-v1';
  const opener = document.getElementById('vt-preferences');
  const box = document.getElementById('vt-consent');
  if (!opener || !box) return;
  opener.hidden = false;
  let loaded = false, timer;
  function read(){
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (v && typeof v.allow === 'boolean' && Number.isFinite(v.until) && v.until > Date.now()) return v;
    } catch {}
    return null;
  }
  function track(){
    if (!eligible || loaded) return;
    loaded = true;
    const q = window.fbq = function(){q.callMethod ? q.callMethod.apply(q,arguments) : q.queue.push(arguments)};
    window._fbq = q;
    q.push=q; q.loaded=true; q.version='2.0'; q.queue=[];
    q('consent','grant');
    q('set','autoConfig',false,pixel);
    q('init',pixel);
    q('track','PageView');
    if(product) q('track','ViewContent',{content_name:product,content_ids:[page],content_type:'product'});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  function clearMeta(){
    for(const name of ['_fbp','_fbc']){
      for(const suffix of ['','; Domain=vitortyso.com.br','; Domain=www.vitortyso.com.br']){
        document.cookie=name+'=; Max-Age=0; Path=/'+suffix;
      }
    }
  }
  function apply(v){
    clearTimeout(timer);
    if (!v?.allow){
      if(loaded) window.fbq('consent','revoke');
      if(loaded || v) clearMeta();
      if(loaded) { location.reload(); return; }
    } else track();
    if(v) timer=setTimeout(sync,Math.min(2147483000,v.until-Date.now()+50));
    box.hidden=!!v || !eligible;
  }
  function sync(){apply(read())}
  function open(){
    const v=read();
    box.querySelector('strong').textContent=v ? (v.allow?'Publicidade permitida':'Publicidade recusada') : 'Cookies de publicidade';
    box.hidden=false;
    box.querySelector('button').focus({preventScroll:true});
  }
  opener.onclick=open;
  box.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    const v={allow:button.value==='yes',until:Date.now()+180*86400000};
    try {localStorage.setItem(key,JSON.stringify(v))} catch {}
    apply(v);
  });
  window.addEventListener('storage',e=>{if(e.key===key || e.key===null)sync()});
  window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
  sync();
})();