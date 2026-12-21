import {questions,calculateDiagnosis,iatQuestions,iatMetricGroups} from './diagnostic.js';
const $=s=>document.querySelector(s);
const key='tyso-idd-frequencia-v5';
let answers={},step=-1,finished=false;
try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&saved.answers&&Date.now()-saved.updatedAt<86400000){for(const q of questions){const n=saved.answers[q.id];if(q.options.some(o=>o.value===n))answers[q.id]=n;}}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({answers,updatedAt:Date.now()}));}catch{}}
function focusTitle(){requestAnimationFrame(()=>$('#quiz-title')?.focus({preventScroll:true}));}
function autoAdvance(container, selected, advance) {
 container.querySelectorAll('.option,[data-value]').forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
 container.querySelectorAll('button').forEach(button => { button.disabled = true; });
 setTimeout(advance, 220);
}
function advanceDiagnosis() {
 if (answers[questions[step]?.id] === undefined) return;
 if (step === questions.length - 1) {finished = true;try{localStorage.removeItem(key)}catch{}}
 else step++;
 show();

}
function focusIatTitle() { requestAnimationFrame(() => $('#iat-title')?.focus({preventScroll:true})); }
function advanceIat() {
 if (iatAnswers[iatStep] === null) return;
 if (iatStep === iatQuestions.length - 1) iatDone = true;
 else iatStep++;
 renderIat();
 focusIatTitle();
}
function show(){
 render();
 const quiz=$('#quiz');
 if(quiz.getBoundingClientRect().top<0||quiz.getBoundingClientRect().top>85)quiz.scrollIntoView({block:'start'});
 focusTitle();
}
function restart(){step=-1;finished=false;answers={};save();show()}
function render(){
 const content=$('#quiz-content'),count=Object.keys(answers).length;
 $('#progress-fill').style.width=(count*100/15)+'%';
 $('.progress').setAttribute('aria-valuenow',String(count));
 if(finished)return renderResult();
 if(step<0){
 $('#step-label').textContent='15 perguntas';
 content.innerHTML=`<div class="quiz-body cover"><div><h3 id="quiz-title" tabindex="-1">Quem escolhe quando você pega o celular?</h3><p>Pense na sua rotina e indique com que frequência cada situação acontece com você. Se não houve oportunidade de observar, escolha “Não se aplica”.</p><button class="button" id="start">${count?'Continuar':'Começar o teste'} <i class="vtarrow a0" aria-hidden="true"></i></button> ${count?'<button class="text-button" id="restart">Recomeçar</button>':''}</div><svg class="engraving" viewBox="0 0 340 245" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1"><ellipse cx="170" cy="122" rx="119" ry="34.0" transform="rotate(-56.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="35.8" transform="rotate(-52.6 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="37.6" transform="rotate(-49.2 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="39.4" transform="rotate(-45.8 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="41.2" transform="rotate(-42.4 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="43.0" transform="rotate(-39.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="44.8" transform="rotate(-35.6 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="46.6" transform="rotate(-32.2 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="48.4" transform="rotate(-28.8 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="50.2" transform="rotate(-25.400000000000002 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="52.0" transform="rotate(-22.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="53.8" transform="rotate(-18.6 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="55.6" transform="rotate(-15.200000000000003 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="57.400000000000006" transform="rotate(-11.800000000000004 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="59.2" transform="rotate(-8.399999999999999 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="61.0" transform="rotate(-5.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="62.8" transform="rotate(-1.6000000000000014 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="64.6" transform="rotate(1.7999999999999972 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="66.4" transform="rotate(5.199999999999996 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="68.2" transform="rotate(8.599999999999994 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="70.0" transform="rotate(12.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="71.80000000000001" transform="rotate(15.399999999999991 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="73.6" transform="rotate(18.799999999999997 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="75.4" transform="rotate(22.200000000000003 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="77.2" transform="rotate(25.599999999999994 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="79.0" transform="rotate(29.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="80.80000000000001" transform="rotate(32.39999999999999 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="82.6" transform="rotate(35.8 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="84.4" transform="rotate(39.2 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="86.2" transform="rotate(42.599999999999994 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="88.0" transform="rotate(46.0 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="89.80000000000001" transform="rotate(49.39999999999999 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="91.6" transform="rotate(52.8 170 122)"/><ellipse cx="170" cy="122" rx="119" ry="93.4" transform="rotate(56.2 170 122)"/></svg></div>`;
 $('#start').onclick=()=>{step=questions.findIndex(q=>answers[q.id]===undefined);if(step<0)step=14;show()};
 if(count)$('#restart').onclick=restart;return;
 }
 const q=questions[step];
 $('#step-label').textContent=(step+1)+' / 15';
 content.innerHTML=`<div class="quiz-body fast">
 <div class="eyebrow">${q.dimension}</div>
 <div class="fixedPrompt"><h3 id="quiz-title" tabindex="-1">${q.title}</h3>${questions.map(item=>'<span aria-hidden="true">'+item.title+'</span>').join('')}</div>
 <div class="options" role="group" aria-labelledby="quiz-title">${q.options.slice(0,4).map(o=>`<button class="option" data-value="${o.value}" aria-pressed="${answers[q.id]===o.value}">${o.label}</button>`).join('')}</div>
 <div class="quiz-controls"><button class="text-button" id="previous"><i class="vtarrow a180" aria-hidden="true"></i> Voltar</button><button class="text-button" data-value="-1" aria-pressed="${answers[q.id]===-1}">Não se aplica</button></div></div>`;
 content.querySelectorAll('[data-value]').forEach(b=>b.onclick=()=>{answers[q.id]=Number(b.dataset.value);save();autoAdvance(content,b,advanceDiagnosis)});
 $('#previous').onclick=()=>{step--;show()};
}
function renderResult(){
 const {groups,score,count}=calculateDiagnosis(answers);
 const meaning=[
 'Pegar o celular ou abrir um aplicativo por hábito, antes de decidir o que fazer.',
 'Desviar a atenção de uma tarefa ou conversa ao notar o celular ou receber um aviso.',
 'Perder o fio do que estava fazendo ao alternar entre o celular e outra atividade.',
 'Buscar o celular para aliviar o tédio ou evitar um pensamento desconfortável.',
 'Usar o celular por mais tempo do que queria, mesmo tendo decidido parar.'
 ];
 const describe=n=>n===null?'Menos de duas respostas válidas.':n===0?'Todas as respostas válidas foram “Nunca”.':n===100?'Todas as respostas válidas foram “Sempre”.':n===67?'A média corresponde a “Frequentemente”.':n===33?'A média corresponde a “Às vezes”.':n<33?'A média ficou entre “Nunca” e “Às vezes”.':n<67?'A média ficou entre “Às vezes” e “Frequentemente”.':'A média ficou entre “Frequentemente” e “Sempre”.';
 const note='A escala resume a frequência que você relatou. Um IDD de 50 é o ponto médio da escala. Não significa que você perdeu metade do seu tempo.';
 const valid=groups.filter(g=>g.score!==null);
 const max=Math.max(0,...valid.map(g=>g.score));
 const leaders=valid.filter(g=>g.score===max);
 const action='O que suas respostas indicam';
 const patterns=[
 'o uso do celular no piloto automático',
 'a atenção desviada pelo celular',
 'a quebra do ritmo de concentração',
 'o uso do celular para aliviar desconfortos',
 'a dificuldade de parar na hora que você escolheu'
 ];
 const insights=[
 'Suas respostas sugerem que, em alguns momentos, você já está usando o celular antes mesmo de decidir o que fazer com ele.',
 'Pelas suas respostas, basta o celular chamar sua atenção para que uma tarefa ou conversa possa ficar em segundo plano.',
 'Suas respostas indicam que, ao alternar entre o celular e outra atividade, você pode perder o fio do que estava fazendo.',
 'Suas respostas sugerem que você recorre ao celular em momentos de desconforto, como uma forma de buscar alívio.',
 'Pelas suas respostas, o tempo que você passa no celular às vezes ultrapassa o limite que você mesmo escolheu.'
 ];
 const ids=leaders.map(g=>groups.indexOf(g));
 let insight;
 if(score===null)insight='As respostas disponíveis ainda não permitem comparar as cinco dimensões da sua rotina.';
 else if(max===0)insight='Você marcou “Nunca” em todas as situações que se aplicam à sua rotina.';
 else if(ids.length===5)insight='Nas suas respostas, as cinco formas de distração aparecem com a mesma frequência média.';
 else if(ids.length>1)insight='Entre os comportamentos que você mais relatou estão '+new Intl.ListFormat('pt-BR').format(ids.map(i=>patterns[i]))+'.';
 else insight=insights[ids[0]];
 const rule='“Nunca” vale 0 ponto, “Às vezes” vale 1 ponto, “Frequentemente” vale 2 e “Sempre” vale 3. Dividimos a soma pelo máximo possível nas respostas válidas, multiplicamos por 100 e arredondamos. “Não se aplica” fica fora da conta. Cada dimensão requer pelo menos duas respostas válidas. O IDD geral exige as cinco dimensões.';
 $('#step-label').textContent='Seu resultado';
 $('#quiz-content').innerHTML=`<div class="quiz-body"><h3 id="quiz-title" tabindex="-1">Seu Índice de Distração Digital</h3>${score===null?'<p>Sem pontuação geral. Faltaram respostas aplicáveis em uma ou mais dimensões. Você pode manter as respostas como estão.</p>':'<div class="idd-number">'+score+'<small> / 100</small></div>'}${score===null?'':`<div class="scaleVT"><div style="--pos:${score}%" class="railVT"></div><div class="ticksVT"><span><b>0</b><br>Nunca</span><span><b>33</b><br>Às vezes</span><span><b>67</b><br>Frequentemente</span><span><b>100</b><br>Sempre</span></div></div><p><strong>${describe(score)}</strong></p>`}<p class="small">${note}</p>
<section class="actionVT"><h4>${action}</h4><p>${insight}</p></section>
<h4>As cinco dimensões</h4><p class="small">Quanto maior o valor, mais frequente foi o comportamento relatado. Toque em cada dimensão para rever suas respostas.</p>
${groups.map((g,i)=>`<details class="dimensionVT"><summary><span class="lineVT"><strong>${g.name}</strong><b>${g.score===null?'—':g.score+'/100'}</b></span>
${g.score===null?'':`<span class="barVT"><i style="width:${g.score}%"></i></span>`}<span class="meaningVT">${meaning[i]}</span><span class="moreVT">Minhas respostas</span></summary>
<p>${describe(g.score)}</p>${questions.slice(i*3,i*3+3).map(q=>`<p class="answerVT">${q.title}<br><strong>${q.options.find(o=>o.value===answers[q.id])?.label??'Sem resposta'}</strong></p>`).join('')}</details>`).join('')}
<details><summary>Como calculamos o IDD · ${count} respostas válidas</summary><p>${rule}</p></details><p class="small">Instrumento autoral de auto-observação, sem validação psicométrica ou finalidade clínica.</p><div class="result-actions"><button class="button" id="download">Salvar resultado</button><button class="text-button" id="review">Revisar respostas</button><button class="text-button" id="restart">Refazer o teste</button></div><a class="text-button" href="index.html#caminhos">Conhecer o movimento <i class="vtarrow a0" aria-hidden="true"></i></a></div>`;
 $('#download').onclick=()=>download(['Vitor Tyso · IDD · '+new Date().toLocaleDateString('pt-BR'),'Resultado · '+(score===null?'Sem pontuação geral':score+'/100'),'0 — Nunca   |   33 — Às vezes   |   67 — Frequentemente   |   100 — Sempre',note,...groups.map((g,i)=>g.name+' — '+(g.score??'Sem dados')+'\n'+meaning[i]+'\n'+describe(g.score)),rule,action,insight,'Auto-observação sem validação psicométrica ou finalidade clínica.'].join('\n\n'),'IDD-Vitor-Tyso.txt');
 $('#review').onclick=()=>{finished=false;step=0;show()};$('#restart').onclick=restart;
}
function download(text,name){const u=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
let iatAnswers=Array(10).fill(null),iatStep=0,iatDone=false;
try{const a=JSON.parse(localStorage.getItem('tyso-offline-iat-v1')||'null');if(Array.isArray(a)&&a.length===10)iatAnswers=a.map(n=>[0,1,2].includes(n)?n:null);}catch{}
function renderIat(){const count=iatAnswers.filter(n=>n!==null).length;$('#iat-step').textContent=`${count}/10 respondidas`;const el=$('#iat-content');if(iatDone){const score=iatAnswers.reduce((s,n)=>s+(n??0),0);el.innerHTML=`<div class="quiz-body"><h3 tabindex="-1" id="iat-title">Seu registro de hoje.</h3><div class="score">${score}<small> /20</small></div><p>Índice de Atenção Tyso · ${new Date().toLocaleDateString('pt-BR')}<br>Registre este número para comparar com seus próximos dias.</p><div class="metrics">${iatMetricGroups.map(g=>{const value=Math.round(g.indexes.reduce((s,i)=>s+(iatAnswers[i]??0),0)/(g.indexes.length*2)*100);return `<div><div class="metric-label"><span>${g.label}</span><span>${value}%</span></div><div class="metric-line"><span style="width:${value}%"></span></div></div>`;}).join('')}</div><div class="result-actions"><button class="button" id="iat-save">Salvar registro <span><i class="vtarrow a90" aria-hidden="true"></i></span></button><button class="text-button" id="iat-restart">Refazer IAT ↻</button></div></div>`;$('#iat-save').onclick=()=>download(`VITOR TYSO — IAT\n${new Date().toLocaleDateString('pt-BR')}\nPontuação: ${score}/20\n\n${iatQuestions.map((q,i)=>q.question+' '+q.options.find(o=>o.points===iatAnswers[i]).label).join('\n')}\n`,'meu-iat-tyso.txt');$('#iat-restart').onclick=()=>{iatAnswers=Array(10).fill(null);iatStep=0;iatDone=false;renderIat();};return;}
const q=iatQuestions[iatStep];el.innerHTML=`<div class="quiz-body"><div class="eyebrow">Pergunta ${iatStep+1} de 10</div><h3 id="iat-title" tabindex="-1">${q.question}</h3><p class="small">Ao escolher uma resposta, você avança automaticamente. Use Voltar para revisar.</p><div class="options" role="group" aria-label="Opções de resposta">${q.options.map(o=>`<button class="option" data-points="${o.points}" aria-pressed="${iatAnswers[iatStep]===o.points}">${o.label}</button>`).join('')}</div><div class="quiz-controls"><button class="text-button" id="iat-prev" ${iatStep===0?'disabled':''}><i class="vtarrow a180" aria-hidden="true"></i> Voltar</button><button class="button" id="iat-next" ${iatAnswers[iatStep]===null?'disabled':''}>${iatStep===9?'Ver meu IAT':'Próxima pergunta'} <span><i class="vtarrow a0" aria-hidden="true"></i></span></button></div></div>`;el.querySelectorAll('[data-points]').forEach(b=>b.onclick=()=>{iatAnswers[iatStep]=Number(b.dataset.points);try{localStorage.setItem('tyso-offline-iat-v1',JSON.stringify(iatAnswers));}catch{}autoAdvance(el,b,advanceIat);});$('#iat-prev').onclick=()=>{if(iatStep>0)iatStep--;renderIat();focusIatTitle();};$('#iat-next').onclick=advanceIat;}
$('#iat-toggle').onclick=()=>{const p=$('#iat-panel');p.hidden=!p.hidden;$('#iat-toggle').setAttribute('aria-expanded',String(!p.hidden));$('#iat-toggle').innerHTML=p.hidden?'Abrir IAT · 10 perguntas <i class="vtarrow a0" aria-hidden="true"></i>':'Fechar IAT −';if(!p.hidden)renderIat();};render();


