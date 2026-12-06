const rituals = [
  {
    tradition: "Stoicismo",
    quote: "Non sono gli eventi a turbare le persone, ma i giudizi che ne danno.",
    author: "Epitteto",
    source: "Manuale, idea centrale",
    lesson: "Prima di reagire, separa il fatto dalla storia che la tua mente ne ha raccontato.",
    question: "Quale interpretazione puoi esaminare invece di trattarla come verità?"
  },
  {
    tradition: "Stoicismo",
    quote: "Hai potere sulla tua mente — non sugli eventi esterni.",
    author: "Marco Aurelio",
    source: "Meditazioni, IV.3",
    lesson: "La serenità comincia quando l'energia smette di contendere con ciò che non ti obbedisce.",
    question: "Qual è l'azione più piccola che oggi dipende interamente da te?"
  },
  {
    tradition: "Stoicismo",
    quote: "Soffriamo più nell'immaginazione che nella realtà.",
    author: "Seneca",
    source: "Lettere a Lucilio, XIII",
    lesson: "L'anticipazione può essere utile; la catastrofe provata e riprovata, no. Torna al dato concreto.",
    question: "Che cosa è successo, precisamente — senza previsioni su ciò che potrebbe accadere?"
  },
  {
    tradition: "Logoterapia",
    quote: "Quando non possiamo più cambiare una situazione, siamo chiamati a cambiare noi stessi.",
    author: "Viktor Frankl",
    source: "Uno psicologo nei lager",
    lesson: "Non ogni circostanza cede. Anche così, la tua risposta può portare dignità e direzione.",
    question: "Quale atteggiamento vorresti scegliere di fronte a ciò che non puoi cambiare?"
  },
  {
    tradition: "Psicologia",
    quote: "La più grande scoperta della mia generazione è che un essere umano può cambiare la propria vita cambiando i propri atteggiamenti mentali.",
    author: "William James",
    source: "Idea attribuita alla sua opera",
    lesson: "Attenzione e abitudine non risolvono tutto, ma plasmano lo spazio tra stimolo e risposta.",
    question: "Quale atteggiamento mentale vale la pena praticare nelle prossime due ore?"
  },
  {
    tradition: "Filosofia",
    quote: "La mia vita è stata piena di terribili disgrazie, la maggior parte delle quali non è mai accaduta.",
    author: "Montaigne",
    source: "Idea attribuita ai Saggi",
    lesson: "La mente cerca di proteggerti prevedendo tutto. La presenza restituisce al timore la giusta proporzione.",
    question: "Quale preoccupazione sta chiedendo prove, e non più tempo di rimuginazione?"
  },
  {
    tradition: "Psicologia esistenziale",
    quote: "Il coraggio non è l'assenza di disperazione; è la capacità di andare avanti nonostante essa.",
    author: "Rollo May",
    source: "Idea centrale della sua opera",
    lesson: "Il coraggio quotidiano è spesso discreto: portare a termine una conversazione, un limite, un passo successivo.",
    question: "Quale piccolo atto di coraggio renderebbe questa giornata più coerente con la persona che vuoi essere?"
  },
  {
    tradition: "Filosofia",
    quote: "L'attenzione, portata al suo grado più alto, è la stessa cosa della preghiera.",
    author: "Simone Weil",
    source: "Riflessioni sul buon uso degli studi",
    lesson: "Prestare attenzione è un modo di rifiutare l'automatico. Il presente si rivela quando smetti di attraversarlo soltanto.",
    question: "A quale persona, compito o sensazione puoi offrire ora la tua piena attenzione?"
  },
  {
    tradition: "Psicologia analitica",
    quote: "Non ci illuminiamo immaginando figure di luce, ma rendendo cosciente l'oscurità.",
    author: "Carl Jung",
    source: "Idea attribuita alla sua opera",
    lesson: "La conoscenza di sé non è negare il disagio; è affrontarlo senza consegnargli il comando.",
    question: "Che cosa potrebbe starti mostrando la tua irritazione o la tua ansia?"
  },
  {
    tradition: "Filosofia",
    quote: "Non sono le cose, ma le opinioni sulle cose, a turbarci.",
    author: "Baruch Spinoza",
    source: "Idea coerente con la sua filosofia degli affetti",
    lesson: "Nominare un'emozione e indagarne la causa riduce la probabilità di agire d'impulso.",
    question: "Quale nome esatto daresti a ciò che provi, senza giudicarti per provarlo?"
  },
  {
    tradition: "Stoicismo",
    quote: "L'arte di vivere somiglia più alla lotta che alla danza.",
    author: "Marco Aurelio",
    source: "Meditazioni, VII.61",
    lesson: "La flessibilità non è passività. È mantenere il centro quando la giornata cambia forma.",
    question: "Dove puoi scambiare la rigidità con la prontezza oggi?"
  },
  {
    tradition: "Stoicismo",
    quote: "Dì prima a te stesso che cosa vuoi essere; poi fai ciò che va fatto.",
    author: "Epitteto",
    source: "Discorsi, idea centrale",
    lesson: "Un'identità scelta acquista forza quando incontra un'azione concreta.",
    question: "Quale atteggiamento di una persona integra puoi praticare nella tua prossima decisione?"
  },
  {
    tradition: "Stoicismo",
    quote: "Nessun vento è favorevole per chi non sa verso quale porto è diretto.",
    author: "Seneca",
    source: "Lettere a Lucilio, LXXI",
    lesson: "La chiarezza di direzione non elimina gli imprevisti, ma aiuta a riconoscere ciò che merita un no.",
    question: "Quale priorità può orientare le tue scelte oggi?"
  },
  {
    tradition: "Filosofia greca",
    quote: "Una vita senza esame non vale la pena di essere vissuta.",
    author: "Socrate",
    source: "Apologia, 38a",
    lesson: "Esaminare la propria vita non è accusarsi; è accorgersi dei pattern prima che decidano per te.",
    question: "Quale tua abitudine merita uno sguardo più onesto?"
  },
  {
    tradition: "Filosofia",
    quote: "Chi ha un perché per vivere può sopportare quasi qualsiasi come.",
    author: "Friedrich Nietzsche",
    source: "Crepuscolo degli idoli",
    lesson: "Quando lo sforzo sembra vuoto, ritrovare il motivo può ridare fiato al passo successivo.",
    question: "Quale valore rende questa difficoltà degna di essere attraversata?"
  },
  {
    tradition: "Filosofia",
    quote: "La vita può essere compresa solo guardando indietro; ma deve essere vissuta guardando avanti.",
    author: "Søren Kierkegaard",
    source: "Diari, idea nota",
    lesson: "Impara dal passato senza pretendere che ti garantisca il futuro.",
    question: "Che cosa insegna il passato — senza dover governare il tuo prossimo passo?"
  },
  {
    tradition: "Filosofia",
    quote: "Pensare è il dialogo silenzioso che la mente intrattiene con se stessa.",
    author: "Hannah Arendt",
    source: "Idea ispirata alla sua opera sul pensiero",
    lesson: "Fermarsi a pensare rende più difficile agire solo per abitudine, paura o imitazione.",
    question: "Quale decisione merita due minuti di silenzio prima di una risposta?"
  },
  {
    tradition: "Filosofia morale",
    quote: "L'attenzione è una forma di giustizia verso il reale.",
    author: "Iris Murdoch",
    source: "Idea ispirata alla sua filosofia dell'attenzione",
    lesson: "Vedere con più precisione riduce il bisogno di incastrare persone e fatti in storie comode.",
    question: "Che cosa potresti non vedere perché hai già deciso com'è la situazione?"
  },
  {
    tradition: "Psicologia cognitiva",
    quote: "Un pensiero automatico è un'ipotesi, non un verdetto.",
    author: "Aaron Beck",
    source: "Idea ispirata alla terapia cognitiva",
    lesson: "I pensieri sorgono in fretta; crederci senza esame è facoltativo.",
    question: "Quali prove sostengono — e quali indeboliscono — il pensiero che ora pesa di più?"
  },
  {
    tradition: "Terapia razionale emotiva",
    quote: "Il disagio cresce quando trasformiamo le preferenze in pretese assolute.",
    author: "Albert Ellis",
    source: "Idea ispirata alla REBT",
    lesson: "Puoi preferire fortemente che qualcosa accada senza concludere che il mondo non dovrebbe essere com'è.",
    question: "Dove un «deve» può essere sostituito da «preferirei»?"
  },
  {
    tradition: "Terapia dell'accettazione e dell'impegno",
    quote: "Non devi vincere ogni pensiero per vivere secondo i tuoi valori.",
    author: "Steven C. Hayes",
    source: "Idea ispirata all'ACT",
    lesson: "Lottare contro ogni pensiero difficile può consumare l'energia che servirebbe a ciò che conta.",
    question: "Quale azione preziosa è possibile anche con questo pensiero presente?"
  },
  {
    tradition: "Psicologia umanistica",
    quote: "Accogliere l'esperienza com'è apre spazio al cambiamento.",
    author: "Carl Rogers",
    source: "Idea ispirata al suo approccio centrato sulla persona",
    lesson: "L'accettazione non è approvazione né resa; è partire da ciò che è vero ora.",
    question: "Che cosa cambia se smetti di discutere con un sentimento per qualche istante?"
  },
  {
    tradition: "Psicologia",
    quote: "Crescere richiede di sopportare la tensione tra chi sei e chi desideri diventare.",
    author: "Karen Horney",
    source: "Idea ispirata alla sua psicologia del sé",
    lesson: "Il cambiamento maturo non chiede perfezione; chiede la disponibilità a restare apprendista.",
    question: "Quale imperfezione puoi tollerare mentre impari qualcosa di importante?"
  },
  {
    tradition: "Psicoanalisi",
    quote: "La libertà comincia quando riconosci le forze che agiscono in te.",
    author: "Erich Fromm",
    source: "Idea ispirata alla sua opera sulla libertà",
    lesson: "Non ogni impulso è un ordine. Riconoscerlo crea un piccolo margine di scelta.",
    question: "Quale impulso puoi notare senza obbedirgli subito?"
  },
  {
    tradition: "Filosofia pratica",
    quote: "Il carattere si forma nella ripetizione di piccole scelte.",
    author: "Aristotele",
    source: "Idea ispirata all'Etica nicomachea",
    lesson: "L'eccellenza non appare solo nelle grandi decisioni; si accumula nel modo in cui pratichi l'ordinario.",
    question: "Quale piccola scelta ripetuta rafforzerebbe il tuo carattere?"
  },
  {
    tradition: "Filosofia buddhista",
    quote: "Il dolore è inevitabile; la lotta aggiunta contro di esso può essere osservata.",
    author: "Tradizione buddhista",
    source: "Idea ispirata all'insegnamento delle due frecce",
    lesson: "C'è il dolore del fatto e c'è lo strato di resistenza, colpa o previsione che possiamo imparare a lasciare andare.",
    question: "Quale parte di questa sofferenza è fatto, e quale parte è la tua lotta contro il fatto?"
  },
  {
    tradition: "Filosofia cinese",
    quote: "Chi conquista se stesso è veramente forte.",
    author: "Laozi",
    source: "Tao Te Ching, idea nota",
    lesson: "La forza interiore non è dominare tutto; è non lasciarsi trascinare da ogni impulso o provocazione.",
    question: "Quale reazione automatica puoi condurre con più calma oggi?"
  },
  {
    tradition: "Psicologia positiva",
    quote: "L'attenzione può essere allenata a notare ciò che è ancora vivo e possibile.",
    author: "Barbara Fredrickson",
    source: "Idea ispirata alla teoria ampliare-e-costruire",
    lesson: "Le emozioni piacevoli non negano la difficoltà; ampliano il repertorio per affrontarla.",
    question: "Quale aspetto buono, piccolo e reale di questa giornata merita di essere notato?"
  },
  {
    tradition: "Filosofia politica",
    quote: "La speranza responsabile nasce dall'azione, non dall'attesa passiva.",
    author: "Václav Havel",
    source: "Idea ispirata ai suoi saggi",
    lesson: "La speranza non è una previsione ottimistica. È scegliere di partecipare al bene che ritieni possibile.",
    question: "Quale gesto concreto può rendere la tua giornata un po' più coerente con questa speranza?"
  },
  {
    tradition: "Psicologia dello sviluppo",
    quote: "Un ambiente sufficientemente buono permette alla persona di sperimentare, sbagliare e tornare a sé.",
    author: "Donald Winnicott",
    source: "Idea ispirata alla sua opera",
    lesson: "Non hai bisogno di condizioni ideali per provare qualcosa; hai bisogno di sufficiente sicurezza per iniziare.",
    question: "Come puoi rendere il prossimo passo un po' più sicuro e possibile?"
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

const dateFormatter = new Intl.DateTimeFormat("it-IT", {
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

const desktop = window.matchMedia("(min-width: 641px)");
const pageShell = document.querySelector(".page-shell");
let resizeFrame;

function fitDesktopViewport() {
  pageShell.style.zoom = "1";
  pageShell.style.minHeight = "100dvh";

  if (!desktop.matches) return;

  const scale = Math.min(1, window.innerHeight / pageShell.scrollHeight);
  pageShell.style.zoom = String(scale);
  pageShell.style.minHeight = `${window.innerHeight / scale}px`;
}

function scheduleViewportFit() {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(fitDesktopViewport);
}

window.addEventListener("resize", scheduleViewportFit);
desktop.addEventListener("change", scheduleViewportFit);
scheduleViewportFit();
