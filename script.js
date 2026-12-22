const rituals = [
  {
    tradition: "Estoicismo",
    quote: "Não são os acontecimentos que perturbam as pessoas, mas os julgamentos que elas fazem sobre eles.",
    author: "Epicteto",
    source: "Manual, ideia central",
    lesson: "Antes de reagir, separe o fato da história que sua mente contou sobre ele.",
    question: "Que interpretação você pode examinar — em vez de tratar como verdade?"
  },
  {
    tradition: "Estoicismo",
    quote: "Você tem poder sobre a sua mente — não sobre os acontecimentos externos.",
    author: "Marco Aurélio",
    source: "Meditações, IV.3",
    lesson: "A serenidade começa quando a energia deixa de disputar o que não obedece a você.",
    question: "Qual é a menor ação que hoje está inteiramente sob o seu controle?"
  },
  {
    tradition: "Estoicismo",
    quote: "Sofremos mais na imaginação do que na realidade.",
    author: "Sêneca",
    source: "Cartas a Lucílio, XIII",
    lesson: "A antecipação pode ser útil; a catástrofe ensaiada, não. Volte ao dado concreto.",
    question: "O que, precisamente, aconteceu — sem previsões sobre o que poderá acontecer?"
  },
  {
    tradition: "Logoterapia",
    quote: "Quando não podemos mais mudar uma situação, somos desafiados a mudar a nós mesmos.",
    author: "Viktor Frankl",
    source: "Em busca de sentido",
    lesson: "Nem toda circunstância cede. Ainda assim, sua resposta pode carregar dignidade e direção.",
    question: "Que postura gostaria de escolher diante do que não pode alterar?"
  },
  {
    tradition: "Psicologia",
    quote: "A maior descoberta da minha geração é que um ser humano pode mudar a sua vida mudando suas atitudes mentais.",
    author: "William James",
    source: "Ideia atribuída a sua obra",
    lesson: "Atenção e hábito não resolvem tudo, mas moldam o espaço entre estímulo e resposta.",
    question: "Qual atitude mental vale praticar nas próximas duas horas?"
  },
  {
    tradition: "Filosofia",
    quote: "Minha vida foi cheia de terríveis infortúnios, a maioria dos quais nunca aconteceu.",
    author: "Montaigne",
    source: "Ideia atribuída aos Ensaios",
    lesson: "A mente tenta proteger você prevendo tudo. A presença devolve proporção ao medo.",
    question: "Que preocupação está pedindo evidência, e não mais tempo de ruminação?"
  },
  {
    tradition: "Psicologia existencial",
    quote: "A coragem não é a ausência de desespero; é a capacidade de seguir apesar dele.",
    author: "Rollo May",
    source: "Ideia central de sua obra",
    lesson: "Coragem cotidiana costuma ser discreta: cumprir uma conversa, um limite, um próximo passo.",
    question: "Que ato pequeno de coragem deixaria este dia mais alinhado a quem você quer ser?"
  },
  {
    tradition: "Filosofia",
    quote: "Atenção, tomada em sua forma mais elevada, é a mesma coisa que oração.",
    author: "Simone Weil",
    source: "Reflexões sobre o bom uso dos estudos",
    lesson: "Prestar atenção é uma forma de recusar o automático. O presente se revela quando você para de apenas atravessá-lo.",
    question: "A que pessoa, tarefa ou sensação você pode oferecer atenção inteira agora?"
  },
  {
    tradition: "Psicologia analítica",
    quote: "Não nos iluminamos imaginando figuras de luz, mas tornando consciente a escuridão.",
    author: "Carl Jung",
    source: "Ideia atribuída a sua obra",
    lesson: "Autoconhecimento não é negar o desconforto; é encará-lo sem entregar a ele o comando.",
    question: "O que a sua irritação ou ansiedade talvez esteja tentando mostrar?"
  },
  {
    tradition: "Filosofia",
    quote: "Não são as coisas, mas as opiniões sobre as coisas, que nos perturbam.",
    author: "Baruch Spinoza",
    source: "Ideia compatível com sua filosofia dos afetos",
    lesson: "Nomear uma emoção e investigar sua causa reduz a chance de agir no impulso dela.",
    question: "Que nome exato você daria ao que está sentindo, sem se julgar por sentir?"
  },
  {
    tradition: "Estoicismo",
    quote: "A arte de viver se parece mais com a luta do que com a dança.",
    author: "Marco Aurélio",
    source: "Meditações, VII.61",
    lesson: "Flexibilidade não é passividade. É manter o centro quando o dia muda de forma.",
    question: "Onde você pode trocar rigidez por prontidão hoje?"
  },
  {
    tradition: "Estoicismo",
    quote: "Primeiro diga a si mesmo o que você quer ser; depois faça o que precisa ser feito.",
    author: "Epicteto",
    source: "Discursos, ideia central",
    lesson: "Uma identidade escolhida ganha força quando encontra uma ação concreta.",
    question: "Que atitude de uma pessoa íntegra você pode praticar na próxima decisão?"
  },
  {
    tradition: "Estoicismo",
    quote: "Nenhum vento é favorável para quem não sabe a que porto se dirige.",
    author: "Sêneca",
    source: "Cartas a Lucílio, LXXI",
    lesson: "Clareza de direção não elimina os imprevistos, mas ajuda a reconhecer o que merece um não.",
    question: "Qual prioridade pode orientar suas escolhas de hoje?"
  },
  {
    tradition: "Filosofia grega",
    quote: "Uma vida sem exame não vale a pena ser vivida.",
    author: "Sócrates",
    source: "Apologia, 38a",
    lesson: "Examinar a própria vida não é se acusar; é perceber os padrões antes que eles decidam por você.",
    question: "Que hábito seu merece uma observação mais honesta?"
  },
  {
    tradition: "Filosofia",
    quote: "Quem tem um porquê para viver pode suportar quase qualquer como.",
    author: "Friedrich Nietzsche",
    source: "Crepúsculo dos Ídolos",
    lesson: "Quando o esforço parece vazio, recuperar o motivo pode devolver fôlego ao próximo passo.",
    question: "Que valor torna esta dificuldade digna de ser atravessada?"
  },
  {
    tradition: "Filosofia",
    quote: "A vida só pode ser compreendida olhando-se para trás; mas deve ser vivida olhando-se para frente.",
    author: "Søren Kierkegaard",
    source: "Diários, ideia conhecida",
    lesson: "Aprenda com o passado sem exigir que ele lhe entregue uma garantia sobre o futuro.",
    question: "O que o passado ensina — sem precisar governar o seu próximo passo?"
  },
  {
    tradition: "Filosofia",
    quote: "Pensar é o diálogo silencioso que a mente mantém consigo mesma.",
    author: "Hannah Arendt",
    source: "Ideia inspirada em sua obra sobre pensamento",
    lesson: "Pausar para pensar torna mais difícil agir apenas por hábito, medo ou imitação.",
    question: "Que decisão merece dois minutos de silêncio antes de uma resposta?"
  },
  {
    tradition: "Filosofia moral",
    quote: "A atenção é uma forma de justiça para com o real.",
    author: "Iris Murdoch",
    source: "Ideia inspirada em sua filosofia da atenção",
    lesson: "Ver com mais precisão diminui a necessidade de encaixar pessoas e fatos em histórias convenientes.",
    question: "O que você talvez não esteja vendo porque já decidiu como a situação é?"
  },
  {
    tradition: "Psicologia cognitiva",
    quote: "Um pensamento automático é uma hipótese, não um veredito.",
    author: "Aaron Beck",
    source: "Ideia inspirada na terapia cognitiva",
    lesson: "Pensamentos surgem rápido; acreditar neles sem exame é opcional.",
    question: "Que evidência sustenta — e que evidência enfraquece — o pensamento que mais pesa agora?"
  },
  {
    tradition: "Terapia racional-emotiva",
    quote: "O desconforto cresce quando transformamos preferências em exigências absolutas.",
    author: "Albert Ellis",
    source: "Ideia inspirada na TREC",
    lesson: "Você pode preferir muito que algo aconteça sem concluir que o mundo não deveria ser como é.",
    question: "Onde um 'precisa' pode ser trocado por 'eu preferiria'?"
  },
  {
    tradition: "Terapia de aceitação e compromisso",
    quote: "Você não precisa vencer cada pensamento para viver de acordo com seus valores.",
    author: "Steven C. Hayes",
    source: "Ideia inspirada na ACT",
    lesson: "Lutar contra todo pensamento difícil pode consumir a energia que serviria àquilo que importa.",
    question: "Que ação valiosa cabe mesmo com esse pensamento presente?"
  },
  {
    tradition: "Psicologia humanista",
    quote: "Aceitar a experiência como ela é abre espaço para a mudança.",
    author: "Carl Rogers",
    source: "Ideia inspirada em sua abordagem centrada na pessoa",
    lesson: "Aceitação não é aprovação nem desistência; é começar pelo que é verdadeiro agora.",
    question: "O que muda se você parar de discutir com um sentimento por alguns instantes?"
  },
  {
    tradition: "Psicologia",
    quote: "Crescer exige suportar a tensão entre quem você é e quem deseja se tornar.",
    author: "Karen Horney",
    source: "Ideia inspirada em sua psicologia do self",
    lesson: "A mudança madura não pede perfeição; pede disposição para permanecer aprendiz.",
    question: "Qual imperfeição você pode tolerar enquanto aprende algo importante?"
  },
  {
    tradition: "Psicanálise",
    quote: "A liberdade começa quando você reconhece as forças que agem em você.",
    author: "Erich Fromm",
    source: "Ideia inspirada em sua obra sobre liberdade",
    lesson: "Nem todo impulso é uma ordem. Reconhecê-lo cria uma pequena margem de escolha.",
    question: "Que impulso você pode notar sem obedecer imediatamente?"
  },
  {
    tradition: "Filosofia prática",
    quote: "O caráter se forma na repetição de escolhas pequenas.",
    author: "Aristóteles",
    source: "Ideia inspirada na Ética a Nicômaco",
    lesson: "A excelência não aparece apenas em grandes decisões; ela se acumula no modo como você pratica o comum.",
    question: "Que pequena escolha repetida fortaleceria seu caráter?"
  },
  {
    tradition: "Filosofia budista",
    quote: "A dor é inevitável; o acréscimo de luta contra ela pode ser observado.",
    author: "Tradição budista",
    source: "Ideia inspirada no ensinamento das duas flechas",
    lesson: "Há a dor do fato e há a camada de resistência, culpa ou previsão que podemos aprender a soltar.",
    question: "Qual parte deste sofrimento é fato, e qual parte é a sua luta contra o fato?"
  },
  {
    tradition: "Filosofia chinesa",
    quote: "Aquele que conquista a si mesmo é verdadeiramente forte.",
    author: "Laozi",
    source: "Tao Te Ching, ideia conhecida",
    lesson: "Força interior não é dominar tudo; é não ser arrastado por cada impulso ou provocação.",
    question: "Que reação automática você pode conduzir com mais calma hoje?"
  },
  {
    tradition: "Psicologia positiva",
    quote: "A atenção pode ser treinada para perceber o que ainda está vivo e possível.",
    author: "Barbara Fredrickson",
    source: "Ideia inspirada na teoria ampliar-e-construir",
    lesson: "Emoções agradáveis não negam a dificuldade; elas ampliam o repertório para lidar com ela.",
    question: "Que aspecto bom, pequeno e real deste dia merece ser notado?"
  },
  {
    tradition: "Filosofia política",
    quote: "A esperança responsável nasce da ação, não da espera passiva.",
    author: "Vaclav Havel",
    source: "Ideia inspirada em seus ensaios",
    lesson: "Esperança não é previsão otimista. É escolher participar do bem que você considera possível.",
    question: "Que gesto concreto pode tornar o seu dia um pouco mais coerente com essa esperança?"
  },
  {
    tradition: "Psicologia do desenvolvimento",
    quote: "Um ambiente suficientemente bom permite que a pessoa experimente, erre e retorne a si.",
    author: "Donald Winnicott",
    source: "Ideia inspirada em sua obra",
    lesson: "Você não precisa de condições ideais para tentar algo; precisa de segurança suficiente para começar.",
    question: "Como pode tornar o próximo passo um pouco mais seguro e possível?"
  },
  {
    tradition: "Vedanta",
    quote: "Você não é o pensamento que passa; é a consciência que o observa.",
    author: "Ramana Maharshi",
    source: "Ideia inspirada no ensinamento de 'Quem sou eu?'",
    lesson: "Em vez de discutir com cada pensamento, volte à percepção quieta que nota o pensamento surgir e passar.",
    question: "Quem está ciente do pensamento que ocupa sua mente agora?"
  },
  {
    tradition: "Vedanta",
    quote: "Aquilo que você procura fora já é o seu próprio ser.",
    author: "Upanishads",
    source: "Ideia inspirada no Chandogya Upanishad",
    lesson: "Buscar aprovação, segurança ou sentido fora é natural; lembrar do que já existe em você devolve proporção à busca.",
    question: "O que você está tentando obter de fora que talvez já esteja disponível dentro?"
  },
  {
    tradition: "Vedanta",
    quote: "Você tem direito à ação, mas não aos frutos dela.",
    author: "Bhagavad Gita",
    source: "Bhagavad Gita, II.47",
    lesson: "Faça a parte que lhe cabe com cuidado e solte a exigência de controlar o resultado. A ação continua sua; o desfecho não.",
    question: "Qual tarefa você pode fazer por inteiro, sem prender sua paz ao resultado?"
  },
  {
    tradition: "Vedanta",
    quote: "Observe o desejo sem se tornar o desejo, e ele perde parte do comando.",
    author: "Nisargadatta Maharaj",
    source: "Ideia inspirada em 'Eu Sou Aquilo'",
    lesson: "Um desejo percebido como clima interno deixa de ser uma ordem. Criar esse intervalo já é liberdade.",
    question: "Que desejo você pode notar agora sem se transformar nele?"
  },
  {
    tradition: "Vedanta",
    quote: "Somos o que nossos pensamentos repetidos nos fizeram; por isso, cuide do que você pensa.",
    author: "Swami Vivekananda",
    source: "Ideia atribuída a suas palestras e escritos",
    lesson: "A repetição abre caminhos na mente. Escolher onde colocar a atenção é uma forma concreta de autodeterminação.",
    question: "Que pensamento você está repetindo hoje que gostaria de interromper?"
  },
  {
    tradition: "Vedanta",
    quote: "Você não é a onda que muda; é o oceano que permanece.",
    author: "Adi Shankara",
    source: "Ideia inspirada no Vivekachudamani",
    lesson: "Emoções, papéis e circunstâncias sobem e descem como ondas. A consciência que os observa não se perde em nenhuma delas.",
    question: "Qual papel ou emoção você está confundindo com quem você é?"
  },
  {
    tradition: "Estoicismo",
    quote: "Não peça que os acontecimentos aconteçam como você quer; queira que aconteçam como acontecem, e sua vida transcorrerá bem.",
    author: "Epicteto",
    source: "Manual, VIII",
    lesson: "Aceitar o fato não é aprovar injustiça nem desistir de agir; é parar de cobrar do real um contrato que ele nunca assinou.",
    question: "O que muda se você parar de exigir que este fato fosse diferente?"
  },
  {
    tradition: "Estoicismo",
    quote: "A alma se tinge da cor dos seus pensamentos.",
    author: "Marco Aurélio",
    source: "Meditações, V.16",
    lesson: "O que você repete mentalmente não fica só na mente: vira disposição do corpo, do olhar e das escolhas.",
    question: "Que pensamento merece menos espaço hoje — e qual merece mais?"
  },
  {
    tradition: "Estoicismo",
    quote: "Não é que tenhamos pouco tempo; é que perdemos muito dele.",
    author: "Sêneca",
    source: "Sobre a brevidade da vida, 1",
    lesson: "A queixa de falta de tempo muitas vezes esconde escolhas que nunca foram examinadas com calma.",
    question: "Onde você está gastando tempo que gostaria de estar investindo?"
  },
  {
    tradition: "Estoicismo",
    quote: "Tenha a morte diante dos olhos e nunca abrigará pensamentos mesquinhos.",
    author: "Epicteto",
    source: "Manual, XXI",
    lesson: "A consciência da finitude não é mórbida: ela relativiza vaidades e devolve urgência ao que realmente importa.",
    question: "Se esta fase da sua vida terminasse breve, o que ainda mereceria sua energia hoje?"
  },
  {
    tradition: "Psicologia individual",
    quote: "Não somos determinados pelo que aconteceu, mas pelo sentido que damos ao que aconteceu.",
    author: "Alfred Adler",
    source: "Ideia inspirada na Psicologia Individual",
    lesson: "Recontar uma história não apaga a dor; devolve ao presente a possibilidade de escolher um novo sentido e um novo passo.",
    question: "Que história do seu passado você pode recontar de um modo mais verdadeiro e mais útil?"
  },
  {
    tradition: "Psicologia do apego",
    quote: "Explorar o mundo com segurança depende de saber que existe um porto para onde retornar.",
    author: "John Bowlby",
    source: "Ideia inspirada na teoria do apego",
    lesson: "Autonomia não se constrói contra os vínculos, mas sobre bases confiáveis. Fortalecer uma base também fortalece a coragem.",
    question: "Para quem ou para o que você pode voltar para recuperar força antes de seguir?"
  },
  {
    tradition: "Psicologia do trauma",
    quote: "O corpo também guarda o que a mente ainda não conseguiu dizer.",
    author: "Bessel van der Kolk",
    source: "Ideia inspirada em 'O corpo guarda as marcas'",
    lesson: "Sentir o corpo com gentileza pode abrir uma saída do piloto automático. Não force nada; apenas note o que já está presente.",
    question: "Que sensação no corpo você pode apenas notar agora, sem tentar mudá-la?"
  },
  {
    tradition: "Psicologia do flow",
    quote: "A experiência de fluxo surge quando desafio e habilidade se equilibram.",
    author: "Mihaly Csikszentmihalyi",
    source: "Ideia inspirada na psicologia do flow",
    lesson: "Ajustar o desafio à capacidade atual rende mais do que exigir de si uma versão idealizada. Comece pelo degrau certo.",
    question: "Como você pode ajustar o tamanho do desafio de hoje?"
  },
  {
    tradition: "Autocompaixão",
    quote: "Fale consigo mesmo como falaria com alguém que ama e está aprendendo.",
    author: "Kristin Neff",
    source: "Ideia inspirada na pesquisa sobre autocompaixão",
    lesson: "A autocrítica às vezes move pelo medo; a autocompaixão sustenta o esforço sem destruir quem você é.",
    question: "Que frase dura você pode trocar por uma fala mais justa consigo mesmo?"
  },
  {
    tradition: "Psicologia cognitiva",
    quote: "Estamos cegos à nossa própria cegueira — e nem sabemos disso.",
    author: "Daniel Kahneman",
    source: "Ideia inspirada em 'Rápido e devagar'",
    lesson: "A confiança na primeira impressão não é prova de precisão. Boas decisões às vezes começam por admitir o que não se vê.",
    question: "Onde você pode buscar uma perspectiva que contrarie sua primeira leitura?"
  }
];

const dateKey = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
};

const dayIndex = (key) => {
  const [year, month, day] = key.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000) % rituals.length;
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long"
});

const today = dateKey();
const ritual = rituals[dayIndex(today)];

document.querySelector("#date").textContent = dateFormatter.format(new Date());
document.querySelector("#tradition").textContent = ritual.tradition;
document.querySelector("#ritual-title").textContent = `“${ritual.quote}”`;
document.querySelector("#author").textContent = ritual.author;
document.querySelector("#source").textContent = ritual.source;
document.querySelector("#lesson").textContent = ritual.lesson;
document.querySelector("#question").textContent = ritual.question;

