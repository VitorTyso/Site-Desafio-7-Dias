const dimensions=['Automatismo','Captura da atenção','Fragmentação','Regulação emocional','Autonomia'];
const options=['Nunca','Às vezes','Frequentemente','Sempre','Não se aplica'].map((label,i)=>({label,value:i===4?-1:i}));
const questions=[
'Peguei o celular sem ter uma finalidade específica.',
'Abri um aplicativo sem perceber que estava fazendo isso.',
'Desbloqueei o celular e esqueci o que pretendia fazer.',
'Interrompi uma atividade ao perceber uma notificação.',
'Senti vontade de verificar o celular apenas por vê-lo próximo de mim.',
'Interrompi uma conversa presencial para verificar o celular.',
'Alternei entre aplicativos enquanto realizava uma tarefa que exigia concentração.',
'Tive dificuldade para retomar uma atividade depois de utilizar o celular.',
'Interrompi uma leitura para consumir algum conteúdo digital sem relação com ela.',
'Recorri ao celular para aliviar o tédio.',
'Utilizei conteúdos digitais para evitar pensar em algum problema.',
'Procurei algum estímulo digital quando me senti desconfortável em silêncio.',
'Permaneci no celular por mais tempo do que havia decidido.',
'Adiei uma atividade importante para continuar consumindo conteúdo digital.',
'Continuei utilizando o celular mesmo querendo interromper o uso.'
].map((title,i)=>({id:'idd'+(i+1),title,dimension:dimensions[Math.floor(i/3)],options}));
function calculateDiagnosis(answers){
 const valid=qs=>qs.map(q=>answers[q.id]).filter(v=>Number.isInteger(v)&&v>=0&&v<=3);
 const mean=vs=>vs.reduce((s,v)=>s+v,0)*100/(3*vs.length);
 const groups=dimensions.map((name,i)=>{
 const vs=valid(questions.slice(i*3,i*3+3));
 return {name:i===4?'Dificuldade de manter a autonomia':name,count:vs.length,score:vs.length>=2?Math.round(mean(vs)):null};
 });
 const vs=valid(questions);
 const score=groups.every(g=>g.score!==null)?Math.round(mean(vs)):null;
 return {groups,score,count:vs.length};
}
const iatQuestions = [
  {
    question: "Horas de tela hoje?",
    options: [
      { label: "Menos de 2h", points: 2 },
      { label: "2-4h", points: 1 },
      { label: "Mais de 4h", points: 0 }
    ]
  },
  {
    question: "Consumiu notícias?",
    options: [
      { label: "Não", points: 2 },
      { label: "Sim brevemente", points: 1 },
      { label: "Sim muito", points: 0 }
    ]
  },
  {
    question: "Minutos de foco profundo?",
    options: [
      { label: "Mais de 60min", points: 2 },
      { label: "30-60min", points: 1 },
      { label: "Menos de 30min", points: 0 }
    ]
  },
  {
    question: "Fez treino físico?",
    options: [
      { label: "Sim", points: 2 },
      { label: "Parcial", points: 1 },
      { label: "Não", points: 0 }
    ]
  },
  {
    question: "Meditação ou silêncio intencional?",
    options: [
      { label: "Sim", points: 2 },
      { label: "Tentou", points: 1 },
      { label: "Não", points: 0 }
    ]
  },
  {
    question: "Progresso no projeto pessoal?",
    options: [
      { label: "Sim", points: 2 },
      { label: "Mínimo", points: 1 },
      { label: "Nada", points: 0 }
    ]
  },
  {
    question: "Presença com família ou pessoas importantes?",
    options: [
      { label: "Alta", points: 2 },
      { label: "Média", points: 1 },
      { label: "Baixa", points: 0 }
    ]
  },
  {
    question: "Qualidade do sono?",
    options: [
      { label: "Boa", points: 2 },
      { label: "Regular", points: 1 },
      { label: "Ruim", points: 0 }
    ]
  },
  {
    question: "Consumo de conteúdo intencional?",
    options: [
      { label: "Sim", points: 2 },
      { label: "Parcial", points: 1 },
      { label: "Não", points: 0 }
    ]
  },
  {
    question: "Como está sua clareza mental agora?",
    options: [
      { label: "Alta", points: 2 },
      { label: "Média", points: 1 },
      { label: "Baixa", points: 0 }
    ]
  }
];

const iatMetricGroups = [
  { label: "ruído", indexes: [0, 1, 8] },
  { label: "presença", indexes: [4, 6, 7] },
  { label: "continuidade", indexes: [2, 3, 5] },
  { label: "clareza", indexes: [2, 4, 7, 9] }
];


export {questions, calculateDiagnosis, iatQuestions, iatMetricGroups};

