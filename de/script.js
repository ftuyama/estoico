const rituals = [
  {
    tradition: "Stoa",
    quote: "Nicht die Ereignisse beunruhigen die Menschen, sondern ihre Urteile über sie.",
    author: "Epiktet",
    source: "Handbuch, Kerngedanke",
    lesson: "Trenne vor jeder Reaktion den Sachverhalt von der Geschichte, die dein Geist daraus gemacht hat.",
    question: "Welche Deutung kannst du prüfen, statt sie für die Wahrheit zu halten?"
  },
  {
    tradition: "Stoa",
    quote: "Du hast Macht über deinen Geist — nicht über äußere Ereignisse.",
    author: "Marc Aurel",
    source: "Selbstbetrachtungen, IV.3",
    lesson: "Gelassenheit beginnt, wenn die Energie aufhört, gegen das zu kämpfen, was dir nicht gehorcht.",
    question: "Welche kleinste Handlung liegt heute ganz in deiner Kontrolle?"
  },
  {
    tradition: "Stoa",
    quote: "Wir leiden mehr in der Vorstellung als in der Wirklichkeit.",
    author: "Seneca",
    source: "Briefe an Lucilius, XIII",
    lesson: "Vorwegnahme kann nützlich sein; die geprobte Katastrophe nicht. Kehre zur konkreten Tatsache zurück.",
    question: "Was ist genau geschehen — ohne Vorhersagen darüber, was geschehen könnte?"
  },
  {
    tradition: "Logotherapie",
    quote: "Wenn wir eine Situation nicht mehr ändern können, sind wir herausgefordert, uns selbst zu ändern.",
    author: "Viktor Frankl",
    source: "… trotzdem Ja zum Leben sagen",
    lesson: "Nicht alles weicht. Dennoch kann deine Antwort Würde und Richtung tragen.",
    question: "Welche Haltung möchtest du gegenüber dem wählen, was du nicht ändern kannst?"
  },
  {
    tradition: "Psychologie",
    quote: "Die größte Entdeckung meiner Generation ist, dass ein Mensch sein Leben ändern kann, indem er seine geistige Haltung ändert.",
    author: "William James",
    source: "Idee, die seinem Werk zugeschrieben wird",
    lesson: "Aufmerksamkeit und Gewohnheit lösen nicht alles, aber sie formen den Raum zwischen Reiz und Reaktion.",
    question: "Welche geistige Haltung lohnt es sich, in den nächsten zwei Stunden zu üben?"
  },
  {
    tradition: "Philosophie",
    quote: "Mein Leben war voll schrecklicher Unglücke, von denen die meisten nie geschehen sind.",
    author: "Montaigne",
    source: "Idee, den Essais zugeschrieben",
    lesson: "Der Geist versucht dich zu schützen, indem er alles vorhersagt. Gegenwart gibt der Angst ihr rechtes Maß zurück.",
    question: "Welche Sorge verlangt nach Belegen statt nach mehr Zeit zum Grübeln?"
  },
  {
    tradition: "Existenzielle Psychologie",
    quote: "Mut ist nicht die Abwesenheit von Verzweiflung; er ist die Fähigkeit, trotz ihr weiterzugehen.",
    author: "Rollo May",
    source: "Kerngedanke seines Werks",
    lesson: "Alltäglicher Mut ist meist leise: ein Gespräch führen, eine Grenze ziehen, den nächsten Schritt gehen.",
    question: "Welche kleine mutige Tat würde diesen Tag eher mit dem Menschen in Einklang bringen, der du sein möchtest?"
  },
  {
    tradition: "Philosophie",
    quote: "Aufmerksamkeit, in ihrer höchsten Form, ist dasselbe wie Gebet.",
    author: "Simone Weil",
    source: "Betrachtungen über den rechten Gebrauch der Studien",
    lesson: "Aufmerksam zu sein heißt, das Automatische abzulehnen. Die Gegenwart zeigt sich, wenn du aufhörst, sie nur zu durchqueren.",
    question: "Welcher Person, Aufgabe oder Empfindung kannst du jetzt deine volle Aufmerksamkeit schenken?"
  },
  {
    tradition: "Analytische Psychologie",
    quote: "Wir werden nicht erleuchtet, indem wir uns Lichtgestalten vorstellen, sondern indem wir das Dunkel bewusst machen.",
    author: "Carl Jung",
    source: "Idee, seinem Werk zugeschrieben",
    lesson: "Selbsterkenntnis heißt nicht, Unbehagen zu leugnen; sie heißt, ihm zu begegnen, ohne ihm die Kontrolle zu übergeben.",
    question: "Was versucht deine Gereiztheit oder Angst dir vielleicht zu zeigen?"
  },
  {
    tradition: "Philosophie",
    quote: "Nicht die Dinge, sondern die Meinungen über die Dinge beunruhigen uns.",
    author: "Baruch Spinoza",
    source: "Idee im Einklang mit seiner Affektenlehre",
    lesson: "Eine Emotion benennen und ihre Ursache untersuchen verringert die Chance, aus ihrem Impuls zu handeln.",
    question: "Welchen genauen Namen würdest du dem geben, was du fühlst — ohne dich dafür zu verurteilen, dass du es fühlst?"
  },
  {
    tradition: "Stoa",
    quote: "Die Kunst zu leben gleicht eher dem Ringen als dem Tanzen.",
    author: "Marc Aurel",
    source: "Selbstbetrachtungen, VII.61",
    lesson: "Flexibilität ist keine Passivität. Sie heißt, die Mitte zu halten, wenn der Tag seine Form ändert.",
    question: "Wo kannst du heute Starrheit gegen Bereitschaft tauschen?"
  },
  {
    tradition: "Stoa",
    quote: "Sage dir zuerst, was du sein willst; dann tue, was getan werden muss.",
    author: "Epiktet",
    source: "Gespräche, Kerngedanke",
    lesson: "Eine gewählte Identität gewinnt Kraft, wenn sie auf eine konkrete Handlung trifft.",
    question: "Welche Haltung eines aufrechten Menschen kannst du in deiner nächsten Entscheidung üben?"
  },
  {
    tradition: "Stoa",
    quote: "Kein Wind ist günstig für den, der nicht weiß, in welchen Hafen er segelt.",
    author: "Seneca",
    source: "Briefe an Lucilius, LXXI",
    lesson: "Klarheit der Richtung beseitigt keine Überraschungen, aber sie hilft zu erkennen, was ein Nein verdient.",
    question: "Welche Priorität kann deine Entscheidungen heute leiten?"
  },
  {
    tradition: "Griechische Philosophie",
    quote: "Das ungeprüfte Leben ist nicht lebenswert.",
    author: "Sokrates",
    source: "Apologie, 38a",
    lesson: "Das eigene Leben zu prüfen heißt nicht, sich anzuklagen; es heißt, Muster zu bemerken, bevor sie für dich entscheiden.",
    question: "Welche Gewohnheit von dir verdient einen ehrlicheren Blick?"
  },
  {
    tradition: "Philosophie",
    quote: "Wer ein Warum zum Leben hat, kann fast jedes Wie ertragen.",
    author: "Friedrich Nietzsche",
    source: "Götzen-Dämmerung",
    lesson: "Wenn die Anstrengung leer erscheint, kann das Wiederfinden des Grundes dem nächsten Schritt Atem geben.",
    question: "Welcher Wert macht diese Schwierigkeit es wert, durchschritten zu werden?"
  },
  {
    tradition: "Philosophie",
    quote: "Das Leben kann nur rückwärts verstanden, aber es muss vorwärts gelebt werden.",
    author: "Søren Kierkegaard",
    source: "Tagebücher, bekannte Idee",
    lesson: "Lerne aus der Vergangenheit, ohne von ihr eine Garantie für die Zukunft zu verlangen.",
    question: "Was lehrt die Vergangenheit — ohne deinen nächsten Schritt regieren zu müssen?"
  },
  {
    tradition: "Philosophie",
    quote: "Denken ist der stille Dialog, den der Geist mit sich selbst führt.",
    author: "Hannah Arendt",
    source: "Idee inspiriert von ihrem Werk über das Denken",
    lesson: "Innezuhalten, um zu denken, macht es schwerer, allein aus Gewohnheit, Angst oder Nachahmung zu handeln.",
    question: "Welche Entscheidung verdient zwei Minuten Stille vor einer Antwort?"
  },
  {
    tradition: "Moralphilosophie",
    quote: "Aufmerksamkeit ist eine Form von Gerechtigkeit gegenüber dem Wirklichen.",
    author: "Iris Murdoch",
    source: "Idee inspiriert von ihrer Philosophie der Aufmerksamkeit",
    lesson: "Genauer zu sehen verringert die Notwendigkeit, Menschen und Tatsachen in bequeme Geschichten zu fügen.",
    question: "Was übersiehst du vielleicht, weil du schon entschieden hast, wie die Lage ist?"
  },
  {
    tradition: "Kognitive Psychologie",
    quote: "Ein automatischer Gedanke ist eine Hypothese, kein Urteil.",
    author: "Aaron Beck",
    source: "Idee inspiriert von der kognitiven Therapie",
    lesson: "Gedanken entstehen schnell; sie ohne Prüfung zu glauben, ist optional.",
    question: "Welche Belege stützen — und welche schwächen — den Gedanken, der jetzt am meisten wiegt?"
  },
  {
    tradition: "Rational-emotive Therapie",
    quote: "Das Unbehagen wächst, wenn wir Vorlieben in absolute Forderungen verwandeln.",
    author: "Albert Ellis",
    source: "Idee inspiriert von der REVT",
    lesson: "Du kannst dir etwas sehr wünschen, ohne zu schließen, dass die Welt nicht so sein sollte, wie sie ist.",
    question: "Wo kann ein „muss“ durch „ich würde lieber“ ersetzt werden?"
  },
  {
    tradition: "Akzeptanz- und Commitmenttherapie",
    quote: "Du musst nicht jeden Gedanken besiegen, um nach deinen Werten zu leben.",
    author: "Steven C. Hayes",
    source: "Idee inspiriert von der ACT",
    lesson: "Gegen jeden schwierigen Gedanken zu kämpfen kann die Energie verbrauchen, die dem Wichtigen dienen würde.",
    question: "Welche wertvolle Handlung ist auch mit diesem Gedanken möglich?"
  },
  {
    tradition: "Humanistische Psychologie",
    quote: "Die Erfahrung so anzunehmen, wie sie ist, öffnet Raum für Veränderung.",
    author: "Carl Rogers",
    source: "Idee inspiriert von seinem personzentrierten Ansatz",
    lesson: "Akzeptanz ist weder Zustimmung noch Aufgabe; sie beginnt bei dem, was jetzt wahr ist.",
    question: "Was ändert sich, wenn du für einen Moment aufhörst, mit einem Gefühl zu streiten?"
  },
  {
    tradition: "Psychologie",
    quote: "Zu wachsen heißt, die Spannung zwischen dem auszuhalten, der du bist, und dem, der du werden willst.",
    author: "Karen Horney",
    source: "Idee inspiriert von ihrer Psychologie des Selbst",
    lesson: "Reife Veränderung verlangt keine Perfektion; sie verlangt die Bereitschaft, Lernender zu bleiben.",
    question: "Welche Unvollkommenheit kannst du dulden, während du etwas Wichtiges lernst?"
  },
  {
    tradition: "Psychoanalyse",
    quote: "Freiheit beginnt, wenn du die Kräfte erkennst, die in dir wirken.",
    author: "Erich Fromm",
    source: "Idee inspiriert von seinem Werk über die Freiheit",
    lesson: "Nicht jeder Impuls ist ein Befehl. Ihn zu erkennen schafft einen kleinen Spielraum der Wahl.",
    question: "Welchen Impuls kannst du bemerken, ohne ihm sofort zu gehorchen?"
  },
  {
    tradition: "Praktische Philosophie",
    quote: "Charakter bildet sich in der Wiederholung kleiner Entscheidungen.",
    author: "Aristoteles",
    source: "Idee inspiriert von der Nikomachischen Ethik",
    lesson: "Exzellenz zeigt sich nicht nur in großen Entscheidungen; sie sammelt sich in der Art, wie du das Alltägliche übst.",
    question: "Welche kleine wiederholte Entscheidung würde deinen Charakter stärken?"
  },
  {
    tradition: "Buddhistische Philosophie",
    quote: "Schmerz ist unvermeidlich; der zusätzliche Kampf gegen ihn lässt sich beobachten.",
    author: "Buddhistische Tradition",
    source: "Idee inspiriert von der Lehre der zwei Pfeile",
    lesson: "Es gibt den Schmerz der Tatsache und die Schicht aus Widerstand, Schuld oder Vorhersage, die wir loszulassen lernen können.",
    question: "Welcher Teil dieses Leidens ist Tatsache, und welcher Teil ist dein Kampf gegen die Tatsache?"
  },
  {
    tradition: "Chinesische Philosophie",
    quote: "Wer sich selbst besiegt, ist wahrhaft stark.",
    author: "Laozi",
    source: "Tao Te King, bekannte Idee",
    lesson: "Innere Stärke heißt nicht, alles zu beherrschen; sie heißt, sich nicht von jedem Impuls oder jeder Provokation mitreißen zu lassen.",
    question: "Welche automatische Reaktion kannst du heute ruhiger lenken?"
  },
  {
    tradition: "Positive Psychologie",
    quote: "Aufmerksamkeit lässt sich darin schulen, wahrzunehmen, was noch lebendig und möglich ist.",
    author: "Barbara Fredrickson",
    source: "Idee inspiriert von der Broaden-and-Build-Theorie",
    lesson: "Angenehme Emotionen leugnen die Schwierigkeit nicht; sie erweitern das Repertoire, mit ihr umzugehen.",
    question: "Welcher gute, kleine, wirkliche Aspekt dieses Tages verdient es, bemerkt zu werden?"
  },
  {
    tradition: "Politische Philosophie",
    quote: "Verantwortliche Hoffnung entsteht aus Handeln, nicht aus passivem Warten.",
    author: "Václav Havel",
    source: "Idee inspiriert von seinen Essays",
    lesson: "Hoffnung ist keine optimistische Vorhersage. Sie ist die Wahl, am Guten teilzuhaben, das du für möglich hältst.",
    question: "Welche konkrete Geste kann deinen Tag ein wenig stimmiger mit dieser Hoffnung machen?"
  },
  {
    tradition: "Entwicklungspsychologie",
    quote: "Ein ausreichend gutes Umfeld erlaubt es einem Menschen, zu experimentieren, Fehler zu machen und zu sich zurückzukehren.",
    author: "Donald Winnicott",
    source: "Idee inspiriert von seinem Werk",
    lesson: "Du brauchst keine idealen Bedingungen, um etwas zu versuchen; du brauchst genug Sicherheit, um zu beginnen.",
    question: "Wie kannst du den nächsten Schritt ein wenig sicherer und möglicher machen?"
  },
  {
    tradition: "Vedanta",
    quote: "Du bist nicht der Gedanke, der vorüberzieht; du bist das Gewahrsein, das ihn bemerkt.",
    author: "Ramana Maharshi",
    source: "Idee inspiriert von der Lehre von „Wer bin ich?“",
    lesson: "Statt mit jedem Gedanken zu diskutieren, kehre zum stillen Gewahrsein zurück, das bemerkt, wie er kommt und geht.",
    question: "Wer ist sich des Gedankens bewusst, der gerade deinen Geist beschäftigt?"
  },
  {
    tradition: "Vedanta",
    quote: "Was du draußen suchst, ist bereits dein eigenes Sein.",
    author: "Upanishaden",
    source: "Idee inspiriert von der Chandogya-Upanishad",
    lesson: "Bestätigung, Sicherheit oder Sinn draußen zu suchen ist natürlich; sich zu erinnern, was schon in dir liegt, gibt der Suche ihr rechtes Maß zurück.",
    question: "Was versuchst du von außen zu bekommen, das vielleicht schon in dir verfügbar ist?"
  },
  {
    tradition: "Vedanta",
    quote: "Du hast ein Recht auf dein Handeln, aber nicht auf dessen Früchte.",
    author: "Bhagavad Gita",
    source: "Bhagavad Gita, II.47",
    lesson: "Tu den Teil, der dir gehört, mit Sorgfalt und lass die Forderung los, das Ergebnis zu kontrollieren. Die Handlung bleibt deine; der Ausgang nicht.",
    question: "Welche Aufgabe kannst du ganz tun, ohne deinen Frieden an das Ergebnis zu binden?"
  },
  {
    tradition: "Vedanta",
    quote: "Beobachte das Verlangen, ohne das Verlangen zu werden, und es verliert einen Teil seiner Macht.",
    author: "Nisargadatta Maharaj",
    source: "Idee inspiriert von „Ich bin das“",
    lesson: "Ein Verlangen, das du als inneres Wetter wahrnimmst, ist kein Befehl mehr. Diesen Abstand zu schaffen ist schon Freiheit.",
    question: "Welches Verlangen kannst du jetzt bemerken, ohne dich in es zu verwandeln?"
  },
  {
    tradition: "Vedanta",
    quote: "Wir sind, was unsere wiederholten Gedanken aus uns gemacht haben; achte deshalb darauf, was du denkst.",
    author: "Swami Vivekananda",
    source: "Idee, seinen Vorträgen und Schriften zugeschrieben",
    lesson: "Wiederholung bahnt Wege im Geist. Zu wählen, wohin du deine Aufmerksamkeit lenkst, ist eine konkrete Form der Selbstbestimmung.",
    question: "Welchen Gedanken wiederholst du heute, den du gern unterbrechen würdest?"
  },
  {
    tradition: "Vedanta",
    quote: "Du bist nicht die Welle, die sich verändert; du bist der Ozean, der bleibt.",
    author: "Adi Shankara",
    source: "Idee inspiriert vom Vivekachudamani",
    lesson: "Emotionen, Rollen und Umstände steigen und fallen wie Wellen. Das Gewahrsein, das sie beobachtet, geht in keiner von ihnen verloren.",
    question: "Welche Rolle oder Emotion verwechselst du mit dem, was du bist?"
  },
  {
    tradition: "Stoa",
    quote: "Verlange nicht, dass die Dinge geschehen, wie du willst; wünsche, dass sie geschehen, wie sie geschehen, und dein Leben wird gut verlaufen.",
    author: "Epiktet",
    source: "Handbuch, VIII",
    lesson: "Eine Tatsache anzunehmen heißt nicht, Unrecht zu billigen oder das Handeln aufzugeben; es heißt, von der Wirklichkeit keinen Vertrag mehr zu verlangen, den sie nie unterschrieben hat.",
    question: "Was ändert sich, wenn du aufhörst zu verlangen, dass diese Tatsache anders wäre?"
  },
  {
    tradition: "Stoa",
    quote: "Die Seele färbt sich in der Farbe ihrer Gedanken.",
    author: "Marc Aurel",
    source: "Selbstbetrachtungen, V.16",
    lesson: "Was du innerlich wiederholst, bleibt nicht nur im Geist: Es wird zur Haltung deines Körpers, deines Blicks und deiner Entscheidungen.",
    question: "Welcher Gedanke verdient heute weniger Raum — und welcher mehr?"
  },
  {
    tradition: "Stoa",
    quote: "Wir haben nicht zu wenig Zeit; wir verschwenden viel davon.",
    author: "Seneca",
    source: "Über die Kürze des Lebens, 1",
    lesson: "Die Klage über Zeitmangel verbirgt oft Entscheidungen, die nie in Ruhe geprüft wurden.",
    question: "Wo verbringst du Zeit, die du lieber investieren würdest?"
  },
  {
    tradition: "Stoa",
    quote: "Halte dir den Tod vor Augen, und du wirst nie kleinliche Gedanken hegen.",
    author: "Epiktet",
    source: "Handbuch, XXI",
    lesson: "Das Bewusstsein der Endlichkeit ist nicht morbide: Es relativiert Eitelkeiten und gibt dem, was wirklich zählt, seine Dringlichkeit zurück.",
    question: "Wenn diese Phase deines Lebens bald enden würde, was würde heute noch deine Energie verdienen?"
  },
  {
    tradition: "Individualpsychologie",
    quote: "Wir werden nicht durch das bestimmt, was geschehen ist, sondern durch den Sinn, den wir dem Geschehenen geben.",
    author: "Alfred Adler",
    source: "Idee inspiriert von der Individualpsychologie",
    lesson: "Eine Geschichte neu zu erzählen löscht den Schmerz nicht; sie gibt der Gegenwart die Möglichkeit zurück, einen neuen Sinn und einen neuen Schritt zu wählen.",
    question: "Welche Geschichte aus deiner Vergangenheit kannst du wahrer und hilfreicher neu erzählen?"
  },
  {
    tradition: "Bindungspsychologie",
    quote: "Die Welt voller Zuversicht zu erkunden setzt voraus, dass es einen Hafen gibt, in den man zurückkehren kann.",
    author: "John Bowlby",
    source: "Idee inspiriert von der Bindungstheorie",
    lesson: "Autonomie entsteht nicht gegen Bindungen, sondern auf verlässlichem Grund. Eine Basis zu stärken stärkt auch den Mut.",
    question: "Zu wem oder wohin kannst du zurückkehren, um Kraft zu schöpfen, bevor du weitergehst?"
  },
  {
    tradition: "Traumapsychologie",
    quote: "Der Körper bewahrt auch, was der Geist noch nicht in Worte fassen konnte.",
    author: "Bessel van der Kolk",
    source: "Idee inspiriert von „Das Trauma in dir“",
    lesson: "Den Körper freundlich zu spüren kann einen Ausweg aus dem Autopilot öffnen. Erzwinge nichts; bemerke nur, was schon da ist.",
    question: "Welche Empfindung im Körper kannst du jetzt einfach bemerken, ohne sie verändern zu wollen?"
  },
  {
    tradition: "Flow-Psychologie",
    quote: "Das Erleben des Flows entsteht, wenn Herausforderung und Fähigkeit im Gleichgewicht sind.",
    author: "Mihaly Csikszentmihalyi",
    source: "Idee inspiriert von der Flow-Psychologie",
    lesson: "Die Herausforderung an dein jetziges Können anzupassen bringt mehr als die Forderung nach einer idealisierten Version deiner selbst. Beginne auf der richtigen Stufe.",
    question: "Wie kannst du die Größe der heutigen Herausforderung anpassen?"
  },
  {
    tradition: "Selbstmitgefühl",
    quote: "Sprich mit dir selbst, wie du mit jemandem sprechen würdest, den du liebst und der gerade lernt.",
    author: "Kristin Neff",
    source: "Idee inspiriert von der Forschung über Selbstmitgefühl",
    lesson: "Selbstkritik treibt manchmal durch Angst an; Selbstmitgefühl trägt die Anstrengung, ohne zu zerstören, wer du bist.",
    question: "Welchen harten Satz kannst du durch eine fairere Art ersetzen, mit dir selbst zu sprechen?"
  },
  {
    tradition: "Kognitive Psychologie",
    quote: "Wir sind blind für unsere eigene Blindheit — und wissen nicht einmal davon.",
    author: "Daniel Kahneman",
    source: "Idee inspiriert von „Schnelles Denken, langsames Denken“",
    lesson: "Vertrauen in den ersten Eindruck ist kein Beweis für Genauigkeit. Gute Entscheidungen beginnen manchmal damit, einzugestehen, was man nicht sieht.",
    question: "Wo kannst du eine Perspektive suchen, die deiner ersten Lesart widerspricht?"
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

const dateFormatter = new Intl.DateTimeFormat("de-DE", {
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

