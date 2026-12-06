const rituals = [
  {
    tradition: "Stoicism",
    quote: "People are not disturbed by events, but by the judgments they make about them.",
    author: "Epictetus",
    source: "Enchiridion, core idea",
    lesson: "Before you react, separate the fact from the story your mind told you about it.",
    question: "Which interpretation can you examine instead of treating it as truth?"
  },
  {
    tradition: "Stoicism",
    quote: "You have power over your mind — not over external events.",
    author: "Marcus Aurelius",
    source: "Meditations, IV.3",
    lesson: "Serenity begins when your energy stops fighting what does not obey you.",
    question: "What is the smallest action today that is entirely under your control?"
  },
  {
    tradition: "Stoicism",
    quote: "We suffer more in imagination than in reality.",
    author: "Seneca",
    source: "Letters to Lucilius, XIII",
    lesson: "Anticipation can be useful; rehearsed catastrophe is not. Return to the concrete fact.",
    question: "What, precisely, happened — without predictions of what might happen?"
  },
  {
    tradition: "Logotherapy",
    quote: "When we are no longer able to change a situation, we are challenged to change ourselves.",
    author: "Viktor Frankl",
    source: "Man's Search for Meaning",
    lesson: "Not every circumstance yields. Even so, your response can carry dignity and direction.",
    question: "What stance would you like to choose toward what you cannot change?"
  },
  {
    tradition: "Psychology",
    quote: "The greatest discovery of my generation is that a human being can alter their life by altering their attitudes of mind.",
    author: "William James",
    source: "Idea attributed to his work",
    lesson: "Attention and habit do not solve everything, but they shape the space between stimulus and response.",
    question: "Which mental attitude is worth practicing in the next two hours?"
  },
  {
    tradition: "Philosophy",
    quote: "My life has been full of terrible misfortunes, most of which never happened.",
    author: "Montaigne",
    source: "Idea attributed to the Essays",
    lesson: "The mind tries to protect you by predicting everything. Presence restores proportion to fear.",
    question: "Which worry is asking for evidence, not more time to ruminate?"
  },
  {
    tradition: "Existential psychology",
    quote: "Courage is not the absence of despair; it is the capacity to move ahead despite it.",
    author: "Rollo May",
    source: "Core idea of his work",
    lesson: "Everyday courage is usually quiet: following through on a conversation, a boundary, a next step.",
    question: "What small act of courage would make today more aligned with who you want to be?"
  },
  {
    tradition: "Philosophy",
    quote: "Attention, taken to its highest degree, is the same thing as prayer.",
    author: "Simone Weil",
    source: "Reflections on the Right Use of School Studies",
    lesson: "Paying attention is a way of refusing the automatic. The present reveals itself when you stop merely passing through it.",
    question: "To which person, task or sensation can you offer your full attention now?"
  },
  {
    tradition: "Analytical psychology",
    quote: "One does not become enlightened by imagining figures of light, but by making the darkness conscious.",
    author: "Carl Jung",
    source: "Idea attributed to his work",
    lesson: "Self-knowledge is not denying discomfort; it is facing it without handing it the controls.",
    question: "What might your irritation or anxiety be trying to show you?"
  },
  {
    tradition: "Philosophy",
    quote: "It is not things themselves, but our opinions about things, that disturb us.",
    author: "Baruch Spinoza",
    source: "Idea consistent with his philosophy of the affects",
    lesson: "Naming an emotion and investigating its cause reduces the chance of acting on its impulse.",
    question: "What exact name would you give to what you are feeling, without judging yourself for feeling it?"
  },
  {
    tradition: "Stoicism",
    quote: "The art of living is more like wrestling than dancing.",
    author: "Marcus Aurelius",
    source: "Meditations, VII.61",
    lesson: "Flexibility is not passivity. It is keeping your center when the day changes shape.",
    question: "Where can you trade rigidity for readiness today?"
  },
  {
    tradition: "Stoicism",
    quote: "First say to yourself what you would be, then do what you have to do.",
    author: "Epictetus",
    source: "Discourses, core idea",
    lesson: "A chosen identity gains strength when it meets a concrete action.",
    question: "Which attitude of an upright person can you practice in your next decision?"
  },
  {
    tradition: "Stoicism",
    quote: "No wind is favorable for one who does not know which port they are sailing to.",
    author: "Seneca",
    source: "Letters to Lucilius, LXXI",
    lesson: "Clarity of direction does not remove surprises, but it helps you recognize what deserves a no.",
    question: "Which priority can guide your choices today?"
  },
  {
    tradition: "Greek philosophy",
    quote: "The unexamined life is not worth living.",
    author: "Socrates",
    source: "Apology, 38a",
    lesson: "Examining your life is not accusing yourself; it is noticing patterns before they decide for you.",
    question: "Which habit of yours deserves a more honest look?"
  },
  {
    tradition: "Philosophy",
    quote: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    source: "Twilight of the Idols",
    lesson: "When effort feels empty, recovering the reason can restore breath to the next step.",
    question: "Which value makes this difficulty worth going through?"
  },
  {
    tradition: "Philosophy",
    quote: "Life can only be understood backwards; but it must be lived forwards.",
    author: "Søren Kierkegaard",
    source: "Journals, well-known idea",
    lesson: "Learn from the past without demanding that it guarantee your future.",
    question: "What does the past teach — without needing to govern your next step?"
  },
  {
    tradition: "Philosophy",
    quote: "Thinking is the silent dialogue the mind holds with itself.",
    author: "Hannah Arendt",
    source: "Idea inspired by her work on thinking",
    lesson: "Pausing to think makes it harder to act purely out of habit, fear or imitation.",
    question: "Which decision deserves two minutes of silence before a response?"
  },
  {
    tradition: "Moral philosophy",
    quote: "Attention is a form of justice toward reality.",
    author: "Iris Murdoch",
    source: "Idea inspired by her philosophy of attention",
    lesson: "Seeing more precisely reduces the need to fit people and facts into convenient stories.",
    question: "What might you be failing to see because you have already decided how the situation is?"
  },
  {
    tradition: "Cognitive psychology",
    quote: "An automatic thought is a hypothesis, not a verdict.",
    author: "Aaron Beck",
    source: "Idea inspired by cognitive therapy",
    lesson: "Thoughts arise quickly; believing them without examination is optional.",
    question: "What evidence supports — and what evidence weakens — the thought weighing on you most right now?"
  },
  {
    tradition: "Rational emotive therapy",
    quote: "Discomfort grows when we turn preferences into absolute demands.",
    author: "Albert Ellis",
    source: "Idea inspired by REBT",
    lesson: "You can strongly prefer that something happen without concluding that the world should not be as it is.",
    question: "Where can a 'must' be replaced by 'I would prefer'?"
  },
  {
    tradition: "Acceptance and commitment therapy",
    quote: "You don't have to win against every thought to live according to your values.",
    author: "Steven C. Hayes",
    source: "Idea inspired by ACT",
    lesson: "Fighting every difficult thought can drain the energy that would serve what matters.",
    question: "What valuable action can fit even with this thought present?"
  },
  {
    tradition: "Humanistic psychology",
    quote: "Accepting experience as it is opens space for change.",
    author: "Carl Rogers",
    source: "Idea inspired by his person-centered approach",
    lesson: "Acceptance is not approval or surrender; it is starting from what is true now.",
    question: "What changes if you stop arguing with a feeling for a few moments?"
  },
  {
    tradition: "Psychology",
    quote: "Growing requires bearing the tension between who you are and who you want to become.",
    author: "Karen Horney",
    source: "Idea inspired by her psychology of the self",
    lesson: "Mature change does not demand perfection; it asks for the willingness to remain a learner.",
    question: "Which imperfection can you tolerate while you learn something important?"
  },
  {
    tradition: "Psychoanalysis",
    quote: "Freedom begins when you recognize the forces acting within you.",
    author: "Erich Fromm",
    source: "Idea inspired by his work on freedom",
    lesson: "Not every impulse is a command. Recognizing it creates a small margin of choice.",
    question: "Which impulse can you notice without obeying it immediately?"
  },
  {
    tradition: "Practical philosophy",
    quote: "Character is formed through the repetition of small choices.",
    author: "Aristotle",
    source: "Idea inspired by the Nicomachean Ethics",
    lesson: "Excellence does not appear only in great decisions; it accumulates in the way you practice the ordinary.",
    question: "Which small repeated choice would strengthen your character?"
  },
  {
    tradition: "Buddhist philosophy",
    quote: "Pain is inevitable; the added struggle against it can be observed.",
    author: "Buddhist tradition",
    source: "Idea inspired by the two arrows teaching",
    lesson: "There is the pain of the fact, and there is the layer of resistance, guilt or prediction we can learn to release.",
    question: "Which part of this suffering is fact, and which part is your struggle against the fact?"
  },
  {
    tradition: "Chinese philosophy",
    quote: "One who conquers himself is truly strong.",
    author: "Laozi",
    source: "Tao Te Ching, well-known idea",
    lesson: "Inner strength is not mastering everything; it is not being dragged by every impulse or provocation.",
    question: "Which automatic reaction can you steer more calmly today?"
  },
  {
    tradition: "Positive psychology",
    quote: "Attention can be trained to notice what is still alive and possible.",
    author: "Barbara Fredrickson",
    source: "Idea inspired by broaden-and-build theory",
    lesson: "Pleasant emotions do not deny difficulty; they broaden the repertoire for dealing with it.",
    question: "Which good, small, real aspect of this day deserves to be noticed?"
  },
  {
    tradition: "Political philosophy",
    quote: "Responsible hope is born of action, not of passive waiting.",
    author: "Václav Havel",
    source: "Idea inspired by his essays",
    lesson: "Hope is not optimistic prediction. It is choosing to take part in the good you consider possible.",
    question: "Which concrete gesture can make your day a little more consistent with that hope?"
  },
  {
    tradition: "Developmental psychology",
    quote: "A good-enough environment allows a person to experiment, make mistakes and return to themselves.",
    author: "Donald Winnicott",
    source: "Idea inspired by his work",
    lesson: "You don't need ideal conditions to try something; you need enough safety to begin.",
    question: "How can you make the next step a little safer and more possible?"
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

const dateFormatter = new Intl.DateTimeFormat("en-US", {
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
