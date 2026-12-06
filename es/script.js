const rituals = [
  {
    tradition: "Estoicismo",
    quote: "No son los acontecimientos los que perturban a las personas, sino los juicios que hacen sobre ellos.",
    author: "Epicteto",
    source: "Enquiridión, idea central",
    lesson: "Antes de reaccionar, separa el hecho de la historia que tu mente contó sobre él.",
    question: "¿Qué interpretación puedes examinar en lugar de tratarla como verdad?"
  },
  {
    tradition: "Estoicismo",
    quote: "Tienes poder sobre tu mente — no sobre los acontecimientos externos.",
    author: "Marco Aurelio",
    source: "Meditaciones, IV.3",
    lesson: "La serenidad comienza cuando la energía deja de disputar con lo que no te obedece.",
    question: "¿Cuál es la acción más pequeña que hoy está por completo bajo tu control?"
  },
  {
    tradition: "Estoicismo",
    quote: "Sufrimos más en la imaginación que en la realidad.",
    author: "Séneca",
    source: "Cartas a Lucilio, XIII",
    lesson: "La anticipación puede ser útil; la catástrofe ensayada, no. Vuelve al dato concreto.",
    question: "¿Qué ocurrió, exactamente, sin predicciones sobre lo que podría ocurrir?"
  },
  {
    tradition: "Logoterapia",
    quote: "Cuando ya no podemos cambiar una situación, somos desafiados a cambiarnos a nosotros mismos.",
    author: "Viktor Frankl",
    source: "El hombre en busca de sentido",
    lesson: "No toda circunstancia cede. Aun así, tu respuesta puede llevar dignidad y dirección.",
    question: "¿Qué postura te gustaría elegir ante lo que no puedes cambiar?"
  },
  {
    tradition: "Psicología",
    quote: "El mayor descubrimiento de mi generación es que un ser humano puede cambiar su vida cambiando sus actitudes mentales.",
    author: "William James",
    source: "Idea atribuida a su obra",
    lesson: "La atención y el hábito no lo resuelven todo, pero moldean el espacio entre estímulo y respuesta.",
    question: "¿Qué actitud mental vale la pena practicar en las próximas dos horas?"
  },
  {
    tradition: "Filosofía",
    quote: "Mi vida ha estado llena de terribles desgracias, la mayoría de las cuales nunca ocurrieron.",
    author: "Montaigne",
    source: "Idea atribuida a los Ensayos",
    lesson: "La mente intenta protegerte prediciéndolo todo. La presencia devuelve la proporción al miedo.",
    question: "¿Qué preocupación está pidiendo pruebas, y no más tiempo de rumiación?"
  },
  {
    tradition: "Psicología existencial",
    quote: "La valentía no es la ausencia de desesperación; es la capacidad de seguir adelante a pesar de ella.",
    author: "Rollo May",
    source: "Idea central de su obra",
    lesson: "La valentía cotidiana suele ser discreta: sostener una conversación, un límite, un siguiente paso.",
    question: "¿Qué pequeño acto de valentía haría que este día estuviera más alineado con quien quieres ser?"
  },
  {
    tradition: "Filosofía",
    quote: "La atención, llevada a su grado más alto, es la misma cosa que la oración.",
    author: "Simone Weil",
    source: "Reflexiones sobre el buen uso de los estudios",
    lesson: "Prestar atención es una forma de rechazar lo automático. El presente se revela cuando dejas de solo atravesarlo.",
    question: "¿A qué persona, tarea o sensación puedes ofrecerle atención plena ahora?"
  },
  {
    tradition: "Psicología analítica",
    quote: "No nos iluminamos imaginando figuras de luz, sino haciendo consciente la oscuridad.",
    author: "Carl Jung",
    source: "Idea atribuida a su obra",
    lesson: "El autoconocimiento no consiste en negar el malestar, sino en afrontarlo sin entregarle el mando.",
    question: "¿Qué podría estar intentando mostrarte tu irritación o tu ansiedad?"
  },
  {
    tradition: "Filosofía",
    quote: "No son las cosas, sino las opiniones sobre las cosas, las que nos perturban.",
    author: "Baruch Spinoza",
    source: "Idea compatible con su filosofía de los afectos",
    lesson: "Nombrar una emoción e investigar su causa reduce la probabilidad de actuar por impulso.",
    question: "¿Qué nombre exacto le darías a lo que sientes, sin juzgarte por sentirlo?"
  },
  {
    tradition: "Estoicismo",
    quote: "El arte de vivir se parece más a la lucha que a la danza.",
    author: "Marco Aurelio",
    source: "Meditaciones, VII.61",
    lesson: "La flexibilidad no es pasividad. Es mantener el centro cuando el día cambia de forma.",
    question: "¿Dónde puedes cambiar la rigidez por la prontitud hoy?"
  },
  {
    tradition: "Estoicismo",
    quote: "Primero dite a ti mismo qué quieres ser; luego haz lo que hay que hacer.",
    author: "Epicteto",
    source: "Discursos, idea central",
    lesson: "Una identidad elegida cobra fuerza cuando encuentra una acción concreta.",
    question: "¿Qué actitud de una persona íntegra puedes practicar en tu próxima decisión?"
  },
  {
    tradition: "Estoicismo",
    quote: "Ningún viento es favorable para quien no sabe a qué puerto se dirige.",
    author: "Séneca",
    source: "Cartas a Lucilio, LXXI",
    lesson: "La claridad de dirección no elimina los imprevistos, pero ayuda a reconocer lo que merece un no.",
    question: "¿Qué prioridad puede orientar tus elecciones de hoy?"
  },
  {
    tradition: "Filosofía griega",
    quote: "Una vida sin examen no vale la pena ser vivida.",
    author: "Sócrates",
    source: "Apología, 38a",
    lesson: "Examinar la propia vida no es acusarse; es percibir los patrones antes de que decidan por ti.",
    question: "¿Qué hábito tuyo merece una mirada más honesta?"
  },
  {
    tradition: "Filosofía",
    quote: "Quien tiene un porqué para vivir puede soportar casi cualquier cómo.",
    author: "Friedrich Nietzsche",
    source: "El crepúsculo de los ídolos",
    lesson: "Cuando el esfuerzo parece vacío, recuperar el motivo puede devolver aliento al siguiente paso.",
    question: "¿Qué valor hace que esta dificultad merezca ser atravesada?"
  },
  {
    tradition: "Filosofía",
    quote: "La vida solo puede comprenderse mirando hacia atrás; pero debe vivirse mirando hacia adelante.",
    author: "Søren Kierkegaard",
    source: "Diarios, idea conocida",
    lesson: "Aprende del pasado sin exigirle una garantía sobre el futuro.",
    question: "¿Qué enseña el pasado, sin necesidad de gobernar tu siguiente paso?"
  },
  {
    tradition: "Filosofía",
    quote: "Pensar es el diálogo silencioso que la mente mantiene consigo misma.",
    author: "Hannah Arendt",
    source: "Idea inspirada en su obra sobre el pensamiento",
    lesson: "Hacer una pausa para pensar hace más difícil actuar solo por hábito, miedo o imitación.",
    question: "¿Qué decisión merece dos minutos de silencio antes de una respuesta?"
  },
  {
    tradition: "Filosofía moral",
    quote: "La atención es una forma de justicia hacia lo real.",
    author: "Iris Murdoch",
    source: "Idea inspirada en su filosofía de la atención",
    lesson: "Ver con más precisión reduce la necesidad de encajar personas y hechos en historias convenientes.",
    question: "¿Qué podrías no estar viendo porque ya decidiste cómo es la situación?"
  },
  {
    tradition: "Psicología cognitiva",
    quote: "Un pensamiento automático es una hipótesis, no un veredicto.",
    author: "Aaron Beck",
    source: "Idea inspirada en la terapia cognitiva",
    lesson: "Los pensamientos surgen rápido; creerlos sin examinarlos es opcional.",
    question: "¿Qué evidencia sostiene — y qué evidencia debilita — el pensamiento que más pesa ahora?"
  },
  {
    tradition: "Terapia racional emotiva",
    quote: "El malestar crece cuando convertimos preferencias en exigencias absolutas.",
    author: "Albert Ellis",
    source: "Idea inspirada en la TREC",
    lesson: "Puedes preferir mucho que algo ocurra sin concluir que el mundo no debería ser como es.",
    question: "¿Dónde puede cambiarse un «tiene que» por «preferiría»?"
  },
  {
    tradition: "Terapia de aceptación y compromiso",
    quote: "No necesitas vencer cada pensamiento para vivir de acuerdo con tus valores.",
    author: "Steven C. Hayes",
    source: "Idea inspirada en la ACT",
    lesson: "Luchar contra todo pensamiento difícil puede consumir la energía que serviría a lo que importa.",
    question: "¿Qué acción valiosa cabe incluso con ese pensamiento presente?"
  },
  {
    tradition: "Psicología humanista",
    quote: "Aceptar la experiencia tal como es abre espacio para el cambio.",
    author: "Carl Rogers",
    source: "Idea inspirada en su enfoque centrado en la persona",
    lesson: "La aceptación no es aprobación ni rendición; es empezar por lo que es verdadero ahora.",
    question: "¿Qué cambia si dejas de discutir con un sentimiento por unos instantes?"
  },
  {
    tradition: "Psicología",
    quote: "Crecer exige soportar la tensión entre quien eres y quien deseas llegar a ser.",
    author: "Karen Horney",
    source: "Idea inspirada en su psicología del self",
    lesson: "El cambio maduro no exige perfección; pide disposición para seguir siendo aprendiz.",
    question: "¿Qué imperfección puedes tolerar mientras aprendes algo importante?"
  },
  {
    tradition: "Psicoanálisis",
    quote: "La libertad comienza cuando reconoces las fuerzas que actúan en ti.",
    author: "Erich Fromm",
    source: "Idea inspirada en su obra sobre la libertad",
    lesson: "No todo impulso es una orden. Reconocerlo crea un pequeño margen de elección.",
    question: "¿Qué impulso puedes notar sin obedecerlo de inmediato?"
  },
  {
    tradition: "Filosofía práctica",
    quote: "El carácter se forma en la repetición de pequeñas elecciones.",
    author: "Aristóteles",
    source: "Idea inspirada en la Ética a Nicómaco",
    lesson: "La excelencia no aparece solo en las grandes decisiones; se acumula en cómo practicas lo cotidiano.",
    question: "¿Qué pequeña elección repetida fortalecería tu carácter?"
  },
  {
    tradition: "Filosofía budista",
    quote: "El dolor es inevitable; el añadido de lucha contra él puede observarse.",
    author: "Tradición budista",
    source: "Idea inspirada en la enseñanza de las dos flechas",
    lesson: "Está el dolor del hecho y está la capa de resistencia, culpa o previsión que podemos aprender a soltar.",
    question: "¿Qué parte de este sufrimiento es hecho, y qué parte es tu lucha contra el hecho?"
  },
  {
    tradition: "Filosofía china",
    quote: "Quien se conquista a sí mismo es verdaderamente fuerte.",
    author: "Laozi",
    source: "Tao Te Ching, idea conocida",
    lesson: "La fuerza interior no es dominarlo todo; es no dejarse arrastrar por cada impulso o provocación.",
    question: "¿Qué reacción automática puedes conducir con más calma hoy?"
  },
  {
    tradition: "Psicología positiva",
    quote: "La atención puede entrenarse para percibir lo que aún está vivo y es posible.",
    author: "Barbara Fredrickson",
    source: "Idea inspirada en la teoría ampliar-y-construir",
    lesson: "Las emociones agradables no niegan la dificultad; amplían el repertorio para afrontarla.",
    question: "¿Qué aspecto bueno, pequeño y real de este día merece ser notado?"
  },
  {
    tradition: "Filosofía política",
    quote: "La esperanza responsable nace de la acción, no de la espera pasiva.",
    author: "Václav Havel",
    source: "Idea inspirada en sus ensayos",
    lesson: "La esperanza no es una predicción optimista. Es elegir participar del bien que consideras posible.",
    question: "¿Qué gesto concreto puede hacer tu día un poco más coherente con esa esperanza?"
  },
  {
    tradition: "Psicología del desarrollo",
    quote: "Un entorno suficientemente bueno permite que la persona experimente, se equivoque y vuelva a sí misma.",
    author: "Donald Winnicott",
    source: "Idea inspirada en su obra",
    lesson: "No necesitas condiciones ideales para intentar algo; necesitas suficiente seguridad para empezar.",
    question: "¿Cómo puedes hacer el siguiente paso un poco más seguro y posible?"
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

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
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
