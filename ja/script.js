const rituals = [
  {
    tradition: "ストア哲学",
    quote: "人を乱すのは出来事ではなく、出来事についての判断である。",
    author: "エピクテトス",
    source: "『エンケイリディオン』中心思想",
    lesson: "反応する前に、事実と、心がその事実について語った物語を分けよう。",
    question: "真実として扱うのではなく、吟味できる解釈はどれか？"
  },
  {
    tradition: "ストア哲学",
    quote: "あなたが力を持つのは自分の心に対してであって、外の出来事に対してではない。",
    author: "マルクス・アウレリウス",
    source: "『自省録』IV.3",
    lesson: "自分の意に従わないものと争うのをやめたとき、静けさが始まる。",
    question: "今日、完全に自分の支配下にある最小の行動は何か？"
  },
  {
    tradition: "ストア哲学",
    quote: "私たちは現実よりも想像の中で多く苦しむ。",
    author: "セネカ",
    source: "『ルキリウスへの手紙』XIII",
    lesson: "予期は役に立つことがある。だが、繰り返し思い描く破滅は役に立たない。具体的な事実に戻ろう。",
    question: "起こるかもしれないことの予測なしに、実際に何が起きたのか？"
  },
  {
    tradition: "ロゴセラピー",
    quote: "状況を変えられなくなったとき、私たちは自分自身を変えるよう問われる。",
    author: "ヴィクトール・フランクル",
    source: "『夜と霧』",
    lesson: "すべての状況が折れるわけではない。それでも、あなたの応答は尊厳と方向性を帯びることができる。",
    question: "変えられないものに対して、どんな姿勢を選びたいか？"
  },
  {
    tradition: "心理学",
    quote: "私の世代の最大の発見は、人間は心の態度を変えることで人生を変えられるということだ。",
    author: "ウィリアム・ジェームズ",
    source: "著作に帰される思想",
    lesson: "注意と習慣はすべてを解決しないが、刺激と反応の間の空間を形づくる。",
    question: "これからの二時間、実践する価値のある心の態度はどれか？"
  },
  {
    tradition: "哲学",
    quote: "私の人生は恐ろしい不運に満ちていたが、そのほとんどは実際には起こらなかった。",
    author: "モンテーニュ",
    source: "『エセー』に帰される思想",
    lesson: "心はすべてを予測してあなたを守ろうとする。今にいることは、恐れに正しい比率を取り戻す。",
    question: "証明を求めている心配はどれか。もっと考え込む時間ではなく。"
  },
  {
    tradition: "実存心理学",
    quote: "勇気とは絶望がないことではなく、絶望があっても前に進む力である。",
    author: "ロロ・メイ",
    source: "著作の中心思想",
    lesson: "日常の勇気はたいてい静かだ。会話をやり遂げること、境界を守ること、次の一歩を踏み出すこと。",
    question: "どんな小さな勇気が、今日をなりたい自分に少し近づけるだろうか？"
  },
  {
    tradition: "哲学",
    quote: "注意を最も高い形まで高めたものは、祈りと同じである。",
    author: "シモーヌ・ヴェイユ",
    source: "『勉強の正しい使い方についての考察』",
    lesson: "注意を払うことは、自動的な生き方を拒むことだ。ただ通り過ぎるのをやめたとき、現在が現れる。",
    question: "今、どの人、どの仕事、どの感覚に十分な注意を向けられるか？"
  },
  {
    tradition: "分析心理学",
    quote: "私たちは光の像を思い描いて啓かれるのではなく、暗さを意識化することで啓かれる。",
    author: "カール・ユング",
    source: "著作に帰される思想",
    lesson: "自己知とは不快を否定することではなく、それに主導権を渡さずに向き合うことだ。",
    question: "あなたの苛立ちや不安は、何を示そうとしているのだろうか？"
  },
  {
    tradition: "哲学",
    quote: "私たちを乱すのは物事ではなく、物事についての意見である。",
    author: "スピノザ",
    source: "感情の哲学に通じる思想",
    lesson: "感情に名前をつけ、その原因を調べることは、その衝動で行動する可能性を減らす。",
    question: "感じていることに、感じたことで自分を裁かずに、どんな正確な名前をつけるだろうか？"
  },
  {
    tradition: "ストア哲学",
    quote: "生きる技術は踊りよりも格闘に似ている。",
    author: "マルクス・アウレリウス",
    source: "『自省録』VII.61",
    lesson: "柔軟さは受動性ではない。一日の形が変わっても中心を保つことだ。",
    question: "今日、どこで硬さを備えに変えられるか？"
  },
  {
    tradition: "ストア哲学",
    quote: "まず自分が何になりたいかを自分に告げ、次に必要なことを行え。",
    author: "エピクテトス",
    source: "『語録』中心思想",
    lesson: "選んだアイデンティティは、具体的な行動に出会ったとき力を増す。",
    question: "次の決断で、誠実な人のどんな態度を実践できるか？"
  },
  {
    tradition: "ストア哲学",
    quote: "どの港へ向かうか知らない者に、追い風はない。",
    author: "セネカ",
    source: "『ルキリウスへの手紙』LXXI",
    lesson: "方向の明晰さは不意の出来事を消さないが、何が「ノー」に値するかを見分ける助けになる。",
    question: "今日の選択を導ける優先順位は何か？"
  },
  {
    tradition: "ギリシャ哲学",
    quote: "吟味されない人生は生きるに値しない。",
    author: "ソクラテス",
    source: "『ソクラテスの弁明』38a",
    lesson: "自分の人生を吟味することは自己非難ではない。パターンがあなたの代わりに決める前に気づくことだ。",
    question: "もっと正直に見る価値のある自分の習慣はどれか？"
  },
  {
    tradition: "哲学",
    quote: "生きる理由を持つ者は、ほとんどどのようにでも耐えられる。",
    author: "フリードリヒ・ニーチェ",
    source: "『偶像の黄昏』",
    lesson: "努力が虚しく感じるとき、理由を取り戻すことが次の一歩に息を吹き込む。",
    question: "この困難をくぐり抜ける価値があるとさせるものは何か？"
  },
  {
    tradition: "哲学",
    quote: "人生は後ろを振り返ってしか理解できない。しかし前を見て生きなければならない。",
    author: "セーレン・キルケゴール",
    source: "『日記』よく知られた思想",
    lesson: "過去から学びつつ、未来の保証を過去に求めないこと。",
    question: "過去は何を教えるか。次の一歩を支配することなく。"
  },
  {
    tradition: "哲学",
    quote: "考えることは、心が自分自身と交わす静かな対話である。",
    author: "ハンナ・アーレント",
    source: "思考についての著作に触発された思想",
    lesson: "立ち止まって考えることは、習慣や恐れ、模倣だけで行動することを難しくする。",
    question: "答える前に二分間の沈黙に値する決断はどれか？"
  },
  {
    tradition: "道徳哲学",
    quote: "注意は現実に対する正義の一形態である。",
    author: "アイリス・マードック",
    source: "注意の哲学に触発された思想",
    lesson: "より正確に見ることは、人や事実を都合のよい物語にはめ込む必要を減らす。",
    question: "すでに状況を決めつけているために、見えていないものは何か？"
  },
  {
    tradition: "認知心理学",
    quote: "自動思考は仮説であり、判決ではない。",
    author: "アーロン・ベック",
    source: "認知療法に触発された思想",
    lesson: "思考はすぐに浮かぶ。吟味せずに信じるかどうかは選べる。",
    question: "今いちばん重くのしかかる思考を、どんな証拠が支え、どんな証拠が弱めるか？"
  },
  {
    tradition: "理性感情療法",
    quote: "好みを絶対的な要求に変えるとき、不快は大きくなる。",
    author: "アルバート・エリス",
    source: "REBTに触発された思想",
    lesson: "何かが起きてほしいと強く望んでも、世界はこうあるべきでないと結論づける必要はない。",
    question: "「ねばならない」を「できればそうしたい」に置き換えられる場所はどこか？"
  },
  {
    tradition: "アクセプタンス&コミットメント療法",
    quote: "価値に沿って生きるために、すべての思考に打ち勝つ必要はない。",
    author: "スティーブン・C・ヘイズ",
    source: "ACTに触発された思想",
    lesson: "困難な思考すべてと戦うことは、大切なことに使うべきエネルギーを消耗させうる。",
    question: "この思考があってもなお可能な、価値ある行動は何か？"
  },
  {
    tradition: "人間性心理学",
    quote: "経験をあるがままに受け入れることは、変化のための空間を開く。",
    author: "カール・ロジャーズ",
    source: "来談者中心アプローチに触発された思想",
    lesson: "受容は承認でも諦めでもない。今真実であることから始めることだ。",
    question: "感情と議論するのをしばらくやめると、何が変わるか？"
  },
  {
    tradition: "心理学",
    quote: "成長するには、今の自分と、なりたい自分との間の緊張に耐える必要がある。",
    author: "カレン・ホーナイ",
    source: "自己心理学に触発された思想",
    lesson: "成熟した変化は完璧を求めない。学び続ける意志を求める。",
    question: "大切なことを学ぶ間、どんな不完全さを許容できるか？"
  },
  {
    tradition: "精神分析",
    quote: "自由は、自分の中で働く力に気づくことから始まる。",
    author: "エーリヒ・フロム",
    source: "自由についての著作に触発された思想",
    lesson: "すべての衝動が命令ではない。それに気づくことが、小さな選択の余地を生む。",
    question: "すぐに従わずに気づける衝動はどれか？"
  },
  {
    tradition: "実践哲学",
    quote: "性格は小さな選択の繰り返しの中で形づくられる。",
    author: "アリストテレス",
    source: "『ニコマコス倫理学』に触発された思想",
    lesson: "卓越性は大きな決断にだけ現れない。日常をどう実践するかに積み重なる。",
    question: "繰り返すことであなたの性格を強める小さな選択は何か？"
  },
  {
    tradition: "仏教哲学",
    quote: "痛みは避けられない。それに対する余分な抵抗は観察できる。",
    author: "仏教の伝統",
    source: "二本の矢の教えに触発された思想",
    lesson: "事実の痛みがあり、抵抗、罪悪感、予測という層がある。後者は手放すことを学べる。",
    question: "この苦しみのどこが事実で、どこが事実に対するあなたの抵抗か？"
  },
  {
    tradition: "中国哲学",
    quote: "自分自身に打ち勝つ者が、真に強い。",
    author: "老子",
    source: "『道徳経』よく知られた思想",
    lesson: "内なる強さはすべてを支配することではない。あらゆる衝動や挑発に引きずられないことだ。",
    question: "今日、より穏やかに導ける自動的な反応はどれか？"
  },
  {
    tradition: "ポジティブ心理学",
    quote: "注意は、まだ生きていて可能なものに気づくよう訓練できる。",
    author: "バーバラ・フレドリクソン",
    source: "拡張・構築理論に触発された思想",
    lesson: "心地よい感情は困難を否定しない。困難に対処するための引き出しを広げる。",
    question: "今日の、よくて小さくて現実的などんな側面に気づく価値があるか？"
  },
  {
    tradition: "政治哲学",
    quote: "責任ある希望は、受動的な待機ではなく行動から生まれる。",
    author: "ヴァーツラフ・ハヴェル",
    source: "彼のエッセイに触発された思想",
    lesson: "希望は楽観的な予測ではない。可能だと考える善に参加することを選ぶことだ。",
    question: "その希望と今日を少しだけ一致させる具体的なしぐさは何か？"
  },
  {
    tradition: "発達心理学",
    quote: "十分に良い環境は、人が試し、間違い、自分に戻ることを許す。",
    author: "ドナルド・ウィニコット",
    source: "著作に触発された思想",
    lesson: "何かを試すのに理想的な条件は要らない。始めるのに十分な安全があればよい。",
    question: "次の一歩を、もう少し安全で可能にするにはどうすればよいか？"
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

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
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
