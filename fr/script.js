const rituals = [
  {
    tradition: "Stoïcisme",
    quote: "Ce ne sont pas les événements qui troublent les gens, mais les jugements qu'ils portent sur eux.",
    author: "Épictète",
    source: "Manuel, idée centrale",
    lesson: "Avant de réagir, séparez le fait de l'histoire que votre esprit s'en est racontée.",
    question: "Quelle interprétation pouvez-vous examiner au lieu de la tenir pour vraie ?"
  },
  {
    tradition: "Stoïcisme",
    quote: "Vous avez du pouvoir sur votre esprit — pas sur les événements extérieurs.",
    author: "Marc Aurèle",
    source: "Pensées pour moi-même, IV.3",
    lesson: "La sérénité commence lorsque l'énergie cesse de se battre contre ce qui ne vous obéit pas.",
    question: "Quelle est la plus petite action qui, aujourd'hui, dépend entièrement de vous ?"
  },
  {
    tradition: "Stoïcisme",
    quote: "Nous souffrons plus dans l'imagination que dans la réalité.",
    author: "Sénèque",
    source: "Lettres à Lucilius, XIII",
    lesson: "L'anticipation peut être utile ; la catastrophe répétée en pensée, non. Revenez au fait concret.",
    question: "Que s'est-il passé, précisément — sans prévisions sur ce qui pourrait arriver ?"
  },
  {
    tradition: "Logothérapie",
    quote: "Lorsque nous ne pouvons plus changer une situation, nous sommes mis au défi de nous changer nous-mêmes.",
    author: "Viktor Frankl",
    source: "Découvrir un sens à sa vie",
    lesson: "Toute circonstance ne cède pas. Votre réponse peut néanmoins porter dignité et direction.",
    question: "Quelle attitude aimeriez-vous choisir face à ce que vous ne pouvez pas changer ?"
  },
  {
    tradition: "Psychologie",
    quote: "La plus grande découverte de ma génération est qu'un être humain peut changer sa vie en changeant ses attitudes mentales.",
    author: "William James",
    source: "Idée attribuée à son œuvre",
    lesson: "L'attention et l'habitude ne résolvent pas tout, mais elles façonnent l'espace entre le stimulus et la réponse.",
    question: "Quelle attitude mentale vaut la peine d'être pratiquée dans les deux prochaines heures ?"
  },
  {
    tradition: "Philosophie",
    quote: "Ma vie a été pleine de terribles malheurs, dont la plupart ne sont jamais arrivés.",
    author: "Montaigne",
    source: "Idée attribuée aux Essais",
    lesson: "L'esprit tente de vous protéger en prévoyant tout. La présence redonne à la peur ses justes proportions.",
    question: "Quelle inquiétude demande des preuves, et non davantage de rumination ?"
  },
  {
    tradition: "Psychologie existentielle",
    quote: "Le courage n'est pas l'absence de désespoir ; c'est la capacité d'avancer malgré lui.",
    author: "Rollo May",
    source: "Idée centrale de son œuvre",
    lesson: "Le courage quotidien est souvent discret : honorer une conversation, une limite, un prochain pas.",
    question: "Quel petit acte de courage rendrait cette journée plus conforme à la personne que vous voulez être ?"
  },
  {
    tradition: "Philosophie",
    quote: "L'attention, portée à son plus haut degré, est la même chose que la prière.",
    author: "Simone Weil",
    source: "Réflexions sur le bon usage des études",
    lesson: "Être attentif est une manière de refuser l'automatique. Le présent se révèle lorsque vous cessez de le traverser machinalement.",
    question: "À quelle personne, tâche ou sensation pouvez-vous offrir toute votre attention maintenant ?"
  },
  {
    tradition: "Psychologie analytique",
    quote: "On ne s'éclaire pas en imaginant des figures de lumière, mais en rendant consciente l'obscurité.",
    author: "Carl Jung",
    source: "Idée attribuée à son œuvre",
    lesson: "La connaissance de soi ne consiste pas à nier l'inconfort, mais à l'affronter sans lui céder le commandement.",
    question: "Que cherchent peut-être à vous montrer votre irritation ou votre anxiété ?"
  },
  {
    tradition: "Philosophie",
    quote: "Ce ne sont pas les choses, mais les opinions que nous en avons, qui nous troublent.",
    author: "Baruch Spinoza",
    source: "Idée compatible avec sa philosophie des affects",
    lesson: "Nommer une émotion et en chercher la cause réduit le risque d'agir sous son impulsion.",
    question: "Quel nom exact donneriez-vous à ce que vous ressentez, sans vous juger de le ressentir ?"
  },
  {
    tradition: "Stoïcisme",
    quote: "L'art de vivre ressemble davantage à la lutte qu'à la danse.",
    author: "Marc Aurèle",
    source: "Pensées pour moi-même, VII.61",
    lesson: "La souplesse n'est pas de la passivité. C'est garder son centre quand la journée change de forme.",
    question: "Où pouvez-vous troquer la rigidité contre la disponibilité aujourd'hui ?"
  },
  {
    tradition: "Stoïcisme",
    quote: "Dites-vous d'abord ce que vous voulez être ; ensuite faites ce qui doit être fait.",
    author: "Épictète",
    source: "Entretiens, idée centrale",
    lesson: "Une identité choisie gagne en force lorsqu'elle rencontre une action concrète.",
    question: "Quelle attitude d'une personne intègre pouvez-vous pratiquer dans votre prochaine décision ?"
  },
  {
    tradition: "Stoïcisme",
    quote: "Aucun vent n'est favorable à celui qui ne sait pas vers quel port il se dirige.",
    author: "Sénèque",
    source: "Lettres à Lucilius, LXXI",
    lesson: "La clarté de direction n'élimine pas les imprévus, mais elle aide à reconnaître ce qui mérite un non.",
    question: "Quelle priorité peut guider vos choix aujourd'hui ?"
  },
  {
    tradition: "Philosophie grecque",
    quote: "Une vie sans examen ne vaut pas la peine d'être vécue.",
    author: "Socrate",
    source: "Apologie, 38a",
    lesson: "Examiner sa vie n'est pas s'accuser ; c'est percevoir les schémas avant qu'ils ne décident pour vous.",
    question: "Quelle habitude mérite un regard plus honnête ?"
  },
  {
    tradition: "Philosophie",
    quote: "Celui qui a un pourquoi vivre peut supporter presque n'importe quel comment.",
    author: "Friedrich Nietzsche",
    source: "Le Crépuscule des idoles",
    lesson: "Quand l'effort semble vide, retrouver la raison peut rendre souffle au prochain pas.",
    question: "Quelle valeur rend cette difficulté digne d'être traversée ?"
  },
  {
    tradition: "Philosophie",
    quote: "La vie ne peut être comprise qu'en regardant en arrière ; mais elle doit être vécue en regardant en avant.",
    author: "Søren Kierkegaard",
    source: "Journal, idée connue",
    lesson: "Apprenez du passé sans exiger de lui une garantie sur l'avenir.",
    question: "Qu'enseigne le passé — sans avoir à gouverner votre prochain pas ?"
  },
  {
    tradition: "Philosophie",
    quote: "Penser est le dialogue silencieux que l'esprit entretient avec lui-même.",
    author: "Hannah Arendt",
    source: "Idée inspirée de son œuvre sur la pensée",
    lesson: "S'arrêter pour penser rend plus difficile d'agir par simple habitude, peur ou imitation.",
    question: "Quelle décision mérite deux minutes de silence avant une réponse ?"
  },
  {
    tradition: "Philosophie morale",
    quote: "L'attention est une forme de justice envers le réel.",
    author: "Iris Murdoch",
    source: "Idée inspirée de sa philosophie de l'attention",
    lesson: "Voir avec plus de précision diminue le besoin d'insérer personnes et faits dans des récits commodes.",
    question: "Que pourriez-vous ne pas voir parce que vous avez déjà décidé de ce qu'est la situation ?"
  },
  {
    tradition: "Psychologie cognitive",
    quote: "Une pensée automatique est une hypothèse, non un verdict.",
    author: "Aaron Beck",
    source: "Idée inspirée de la thérapie cognitive",
    lesson: "Les pensées surgissent vite ; les croire sans examen est facultatif.",
    question: "Quelles preuves soutiennent — et quelles preuves affaiblissent — la pensée qui pèse le plus maintenant ?"
  },
  {
    tradition: "Thérapie rationnelle émotive",
    quote: "L'inconfort grandit lorsque nous transformons nos préférences en exigences absolues.",
    author: "Albert Ellis",
    source: "Idée inspirée de la TREC",
    lesson: "Vous pouvez vivement préférer que quelque chose arrive sans conclure que le monde ne devrait pas être comme il est.",
    question: "Où un « il faut » peut-il être remplacé par « je préférerais » ?"
  },
  {
    tradition: "Thérapie d'acceptation et d'engagement",
    quote: "Vous n'avez pas besoin de vaincre chaque pensée pour vivre selon vos valeurs.",
    author: "Steven C. Hayes",
    source: "Idée inspirée de l'ACT",
    lesson: "Lutter contre chaque pensée difficile peut épuiser l'énergie qui servirait à ce qui compte.",
    question: "Quelle action précieuse reste possible même avec cette pensée présente ?"
  },
  {
    tradition: "Psychologie humaniste",
    quote: "Accepter l'expérience telle qu'elle est ouvre un espace pour le changement.",
    author: "Carl Rogers",
    source: "Idée inspirée de son approche centrée sur la personne",
    lesson: "L'acceptation n'est ni approbation ni renoncement ; c'est partir de ce qui est vrai maintenant.",
    question: "Qu'est-ce qui change si vous cessez de discuter avec un sentiment pendant quelques instants ?"
  },
  {
    tradition: "Psychologie",
    quote: "Grandir exige de supporter la tension entre qui vous êtes et qui vous voulez devenir.",
    author: "Karen Horney",
    source: "Idée inspirée de sa psychologie du soi",
    lesson: "Le changement mûr n'exige pas la perfection ; il demande la volonté de rester un apprenant.",
    question: "Quelle imperfection pouvez-vous tolérer pendant que vous apprenez quelque chose d'important ?"
  },
  {
    tradition: "Psychanalyse",
    quote: "La liberté commence lorsque vous reconnaissez les forces qui agissent en vous.",
    author: "Erich Fromm",
    source: "Idée inspirée de son œuvre sur la liberté",
    lesson: "Tout élan n'est pas un ordre. Le reconnaître crée une petite marge de choix.",
    question: "Quel élan pouvez-vous remarquer sans lui obéir immédiatement ?"
  },
  {
    tradition: "Philosophie pratique",
    quote: "Le caractère se forme dans la répétition de petits choix.",
    author: "Aristote",
    source: "Idée inspirée de l'Éthique à Nicomaque",
    lesson: "L'excellence n'apparaît pas seulement dans les grandes décisions ; elle s'accumule dans la manière dont vous pratiquez l'ordinaire.",
    question: "Quel petit choix répété renforcerait votre caractère ?"
  },
  {
    tradition: "Philosophie bouddhiste",
    quote: "La douleur est inévitable ; la lutte ajoutée contre elle peut être observée.",
    author: "Tradition bouddhiste",
    source: "Idée inspirée de l'enseignement des deux flèches",
    lesson: "Il y a la douleur du fait, et il y a la couche de résistance, de culpabilité ou de prévision que nous pouvons apprendre à relâcher.",
    question: "Quelle part de cette souffrance est un fait, et quelle part est votre lutte contre le fait ?"
  },
  {
    tradition: "Philosophie chinoise",
    quote: "Celui qui se conquiert lui-même est véritablement fort.",
    author: "Laozi",
    source: "Tao Te King, idée connue",
    lesson: "La force intérieure n'est pas de tout maîtriser ; c'est de ne pas se laisser entraîner par chaque élan ou provocation.",
    question: "Quelle réaction automatique pouvez-vous conduire plus calmement aujourd'hui ?"
  },
  {
    tradition: "Psychologie positive",
    quote: "L'attention peut être entraînée à percevoir ce qui est encore vivant et possible.",
    author: "Barbara Fredrickson",
    source: "Idée inspirée de la théorie élargir-et-construire",
    lesson: "Les émotions agréables ne nient pas la difficulté ; elles élargissent le répertoire pour y faire face.",
    question: "Quel aspect bon, petit et réel de cette journée mérite d'être remarqué ?"
  },
  {
    tradition: "Philosophie politique",
    quote: "L'espérance responsable naît de l'action, non de l'attente passive.",
    author: "Václav Havel",
    source: "Idée inspirée de ses essais",
    lesson: "L'espérance n'est pas une prédiction optimiste. C'est choisir de participer au bien que vous jugez possible.",
    question: "Quel geste concret peut rendre votre journée un peu plus cohérente avec cette espérance ?"
  },
  {
    tradition: "Psychologie du développement",
    quote: "Un environnement suffisamment bon permet à la personne d'expérimenter, de se tromper et de revenir à elle-même.",
    author: "Donald Winnicott",
    source: "Idée inspirée de son œuvre",
    lesson: "Vous n'avez pas besoin de conditions idéales pour tenter quelque chose ; vous avez besoin de suffisamment de sécurité pour commencer.",
    question: "Comment rendre le prochain pas un peu plus sûr et plus possible ?"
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

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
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
