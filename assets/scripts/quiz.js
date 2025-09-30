let selected = null;
let currentQuestion = 0;
let score = 0;

const questions = [
  {
    question: "Qual dessas opções é importante para manter uma boa saúde mental?",
    options: [
      "a) Estudar até a exaustão",
      "b) Praticar meditação regularmente",
      "c) Evitar a socialização com amigos",
      "d) Ficar acordado durante a noite"
    ]
  },
  {
    question: "Qual é uma boa prática para manter a saúde do coração?",
    options: [
      "a) Comer fast-food frequentemente",
      "b) Praticar atividades físicas regularmente",
      "c) Dormir menos de 5 horas por noite",
      "d) Evitar frutas e legumes"
    ]
  },
  {
    question: "Qual é uma fonte saudável de proteína?",
    options: [
      "a) Batatas fritas",
      "b) Frango grelhado",
      "c) Refrigerante",
      "d) Doces"
    ]
  },
  {
    question: "Qual vitamina é importante para a saúde dos ossos?",
    options: [
      "a) Vitamina C",
      "b) Vitamina D",
      "c) Vitamina A",
      "d) Vitamina E"
    ]
  },
  {
    question: "Qual é um benefício do exercício regular?",
    options: [
      "a) Aumento do risco de doenças cardíacas",
      "b) Melhora da saúde mental",
      "c) Diminuição da flexibilidade",
      "d) Aumento do peso corporal"
    ]
  },
  {
    question: "Quantas horas de sono são recomendadas para adultos por noite?",
    options: [
      "a) 4 horas",
      "b) 6 horas",
      "c) 8 horas",
      "d) 10 horas"
    ]
  },
  {
    question: "Qual é a melhor maneira de prevenir a propagação de germes?",
    options: [
      "a) Lavar as mãos regularmente",
      "b) Tocar o rosto com frequência",
      "c) Compartilhar utensílios pessoais",
      "d) Evitar o uso de sabão"
    ]
  },
  {
    question: "Qual é uma forma eficaz de prevenir a gripe?",
    options: [
      "a) Evitar a vacinação",
      "b) Tomar antibióticos regularmente",
      "c) Praticar boa higiene e tomar a vacina anual",
      "d) Ficar em ambientes fechados"
    ]
  },
  {
    question: "Com que frequência você deve escovar os dentes?",
    options: [
      "a) Uma vez por semana",
      "b) Uma vez por dia",
      "c) Duas vezes por dia",
      "d) Após cada refeição"
    ]
  },
  {
    question: "Qual é uma técnica eficaz para reduzir o estresse?",
    options: [
      "a) Ignorar os problemas",
      "b) Praticar respiração profunda",
      "c) Aumentar a carga de trabalho",
      "d) Evitar atividades relaxantes"
    ]
  },
  {
    question: "Qual é um fator de risco para doenças cardíacas?",
    options: [
      "a) Exercício regular",
      "b) Dieta balanceada",
      "c) Tabagismo",
      "d) Peso saudável"
    ]
  },
  {
    question: "Qual é uma boa prática para proteger os olhos?",
    options: [
      "a) Olhar diretamente para o sol",
      "b) Usar óculos de sol com proteção UV",
      "c) Ler em ambientes escuros",
      "d) Esfregar os olhos com frequência"
    ]
  },
  {
    question: "Qual é uma forma de prevenir o envelhecimento precoce da pele?",
    options: [
      "a) Exposição excessiva ao sol",
      "b) Usar protetor solar diariamente",
      "c) Fumar",
      "d) Não hidratar a pele"
    ]
  },
  {
    question: "Qual é um exemplo de carboidrato complexo?",
    options: [
      "a) Açúcar refinado",
      "b) Pão branco",
      "c) Arroz integral",
      "d) Refrigerante"
    ]
  },
  {
    question: "Qual é um tipo de exercício que melhora a resistência cardiovascular?",
    options: [
      "a) Levantamento de peso",
      "b) Yoga",
      "c) Corrida",
      "d) Alongamento"
    ]
  },
  {
    question: "Qual é um sinal de que alguém pode estar sofrendo de depressão?",
    options: [
      "a) Sentir-se feliz o tempo todo",
      "b) Perda de interesse em atividades que antes gostava",
      "c) Aumento da energia",
      "d) Apetite aumentado"
    ]
  },
  {
    question: "Qual é uma maneira de reduzir o risco de diabetes tipo 2?",
    options: [
      "a) Consumir grandes quantidades de açúcar",
      "b) Manter um peso saudável e praticar exercícios",
      "c) Evitar todas as formas de carboidratos",
      "d) Dormir menos de 6 horas por noite"
    ]
  },
  {
    question: "Qual é um nutriente importante para fortalecer o sistema imunológico?",
    options: [
      "a) Gorduras trans",
      "b) Vitamina C",
      "c) Açúcares adicionados",
      "d) Sal em excesso"
    ]
  },
  {
    question: "Qual é uma forma de proteger a audição?",
    options: [
      "a) Ouvir música em volume máximo",
      "b) Usar protetores auriculares em ambientes barulhentos",
      "c) Ignorar zumbidos nos ouvidos",
      "d) Não limpar os ouvidos regularmente"
    ]
  },
  {
    question: "Qual é um sintoma comum de um ataque cardíaco?",
    options: [
      "a) Dor no braço direito",
      "b) Dor no peito que pode irradiar para o braço esquerdo",
      "c) Coceira na pele",
      "d) Visão embaçada"
    ]
  },
  {
    question: "Qual é uma prática que pode melhorar a saúde respiratória?",
    options: [
      "a) Fumar",
      "b) Praticar exercícios de respiração profunda",
      "c) Viver em áreas com alta poluição",
      "d) Evitar atividades ao ar livre"
    ]
  },
  {
    question: "Qual é um hábito saudável para manter o bem-estar geral?",
    options: [
      "a) Beber água regularmente",
      "b) Consumir álcool em excesso",
      "c) Pular refeições",
      "d) Evitar check-ups médicos"
    ]
  }
];

function selectOption(element) {
  document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
  element.classList.add('selected');
  selected = element.textContent;
}

function nextQuestion() {
  if (!selected) {
    alert('Por favor, selecione uma opção!');
    return;
  }

  document.getElementById('selectedAnswer').textContent = selected;
  var myModal = new bootstrap.Modal(document.getElementById('responseModal'), {});
  myModal.show();
}

function loadNextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion(currentQuestion);
  } else {
    alert('Parabéns! Você terminou o quiz.');
    window.location.href = '../../html/result.html'; 
  }
}

function loadQuestion(questionIndex) {
  const question = questions[questionIndex];
  document.getElementById('questionTitle').textContent = question.question;
  const options = document.querySelectorAll('.option');

  options.forEach((option, index) => {
    option.textContent = question.options[index];
  });
  selected = null;
  document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
}

function exitQuiz() {
  window.location.href = "../../home.html";
}

function showExitModal() {
  var exitModal = new bootstrap.Modal(document.getElementById('exitModal'), {});
  exitModal.show();
}

window.onload = function() {
  loadQuestion(currentQuestion);
};


function nextQuestion() {
  if (!selected) {
    alert('Por favor, selecione uma opção!');
    return;
  }

  const correctAnswers = [
    "b) Praticar meditação regularmente",
    "b) Praticar atividades físicas regularmente",
    "b) Frango grelhado",
    "b) Vitamina D",
    "b) Melhora da saúde mental",
    "c) 8 horas",
    "a) Lavar as mãos regularmente",
    "c) Praticar boa higiene e tomar a vacina anual",
    "c) Duas vezes por dia",
    "b) Praticar respiração profunda",
    "c) Tabagismo",
    "b) Usar óculos de sol com proteção UV",
    "b) Usar protetor solar diariamente",
    "c) Arroz integral",
    "c) Corrida",
    "b) Perda de interesse em atividades que antes gostava",
    "b) Manter um peso saudável e praticar exercícios",
    "b) Vitamina C",
    "b) Usar protetores auriculares em ambientes barulhentos",
    "b) Dor no peito que pode irradiar para o braço esquerdo",
    "b) Praticar exercícios de respiração profunda",
    "a) Beber água regularmente",
  ];

  if (selected === correctAnswers[currentQuestion]) {
    score++;
  }

  localStorage.setItem('quizScore', score);
  localStorage.setItem('quizTotal', questions.length);
  
  document.getElementById('selectedAnswer').textContent = selected;
  var myModal = new bootstrap.Modal(document.getElementById('responseModal'), {});
  myModal.show();
}
