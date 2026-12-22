const rituals = [
  {
    tradition: "斯多葛主义",
    quote: "扰乱人们的不是事件本身，而是他们对事件的判断。",
    author: "爱比克泰德",
    source: "《手册》核心思想",
    lesson: "在反应之前，把事实与你的心智围绕它编造的故事分开。",
    question: "有哪一种解释，你可以去审视，而不是把它当作真相？"
  },
  {
    tradition: "斯多葛主义",
    quote: "你有力量掌控自己的心灵——而非外在事件。",
    author: "马可·奥勒留",
    source: "《沉思录》IV.3",
    lesson: "当能量不再与不服从你的事物较劲时，宁静便开始了。",
    question: "今天完全在你掌控之中的最小行动是什么？"
  },
  {
    tradition: "斯多葛主义",
    quote: "我们在想象中比在现实中承受更多痛苦。",
    author: "塞内加",
    source: "《致卢西利乌斯书信》XIII",
    lesson: "预先设想可能有用；反复排演灾难则不然。回到具体的事实。",
    question: "究竟发生了什么——不带对可能之事的预测？"
  },
  {
    tradition: "意义疗法",
    quote: "当我们再也无法改变处境时，就被挑战去改变自己。",
    author: "维克多·弗兰克尔",
    source: "《活出生命的意义》",
    lesson: "并非所有处境都会让步。即便如此，你的回应仍可以带着尊严与方向。",
    question: "面对无法改变之事，你愿意选择怎样的姿态？"
  },
  {
    tradition: "心理学",
    quote: "我这一代最伟大的发现是：一个人可以通过改变心态来改变自己的人生。",
    author: "威廉·詹姆斯",
    source: "归于其著作的思想",
    lesson: "注意力与习惯不能解决一切，但它们塑造了刺激与回应之间的空间。",
    question: "接下来两小时，哪种心态值得练习？"
  },
  {
    tradition: "哲学",
    quote: "我的一生充满可怕的不幸，其中大多数从未发生。",
    author: "蒙田",
    source: "归于《随笔集》的思想",
    lesson: "心智试图通过预测一切来保护你。临在让恐惧恢复恰当的比例。",
    question: "哪一种担忧需要的是证据，而不是更多反刍的时间？"
  },
  {
    tradition: "存在主义心理学",
    quote: "勇气不是没有绝望，而是尽管绝望仍能前行。",
    author: "罗洛·梅",
    source: "其著作的核心思想",
    lesson: "日常的勇气往往很安静：完成一次对话、守住一条边界、迈出下一步。",
    question: "怎样一个小小的勇敢举动，会让今天更接近你想成为的人？"
  },
  {
    tradition: "哲学",
    quote: "注意力提升到最高形式，便与祈祷无异。",
    author: "西蒙娜·薇依",
    source: "《关于学业正确使用的思考》",
    lesson: "专注是一种拒绝自动化的方式。当你不再只是匆匆穿过当下，它才会显现。",
    question: "此刻，你可以把完整的注意力献给哪个人、哪项任务或哪种感受？"
  },
  {
    tradition: "分析心理学",
    quote: "我们并非通过想象光明的形象而获得启迪，而是通过让黑暗变得有意识。",
    author: "卡尔·荣格",
    source: "归于其著作的思想",
    lesson: "自我认识不是否认不适，而是面对它，却不把主导权交给它。",
    question: "你的烦躁或焦虑，也许正试图向你显示什么？"
  },
  {
    tradition: "哲学",
    quote: "扰乱我们的不是事物，而是对事物的看法。",
    author: "斯宾诺莎",
    source: "与其情感哲学相符的思想",
    lesson: "为情绪命名并探究其成因，能降低凭冲动行事的可能。",
    question: "如果不因感受而评判自己，你会给此刻的感受起什么确切的名字？"
  },
  {
    tradition: "斯多葛主义",
    quote: "生活的艺术更像摔跤，而非舞蹈。",
    author: "马可·奥勒留",
    source: "《沉思录》VII.61",
    lesson: "灵活不是被动。它是在一天改变形状时守住中心。",
    question: "今天，你可以在哪里把僵硬换成从容？"
  },
  {
    tradition: "斯多葛主义",
    quote: "先告诉自己你想成为什么，然后去做必须做的事。",
    author: "爱比克泰德",
    source: "《论说集》核心思想",
    lesson: "选定的身份在遇到具体行动时才会获得力量。",
    question: "在下一次决定中，你可以实践正直之人的哪种态度？"
  },
  {
    tradition: "斯多葛主义",
    quote: "对不知道自己要驶向哪个港口的人，没有顺风。",
    author: "塞内加",
    source: "《致卢西利乌斯书信》LXXI",
    lesson: "方向的清晰不能消除意外，但能帮你认出什么值得说‘不’。",
    question: "哪一种优先事项可以指引你今天的选择？"
  },
  {
    tradition: "古希腊哲学",
    quote: "未经省察的人生不值得过。",
    author: "苏格拉底",
    source: "《申辩篇》38a",
    lesson: "省察人生不是自我控诉，而是在模式替你做决定之前察觉它们。",
    question: "你的哪一种习惯值得更诚实的审视？"
  },
  {
    tradition: "哲学",
    quote: "一个人只要知道自己为什么而活，就可以忍受几乎任何一种活法。",
    author: "弗里德里希·尼采",
    source: "《偶像的黄昏》",
    lesson: "当努力显得空洞时，找回理由可以为下一步重新注入气息。",
    question: "哪一种价值让这份困难值得穿越？"
  },
  {
    tradition: "哲学",
    quote: "人生只能向后理解，却必须向前生活。",
    author: "索伦·克尔凯郭尔",
    source: "《日记》中广为人知的思想",
    lesson: "从过去学习，但不必要求它为你保证未来。",
    question: "过去教会了什么——而不必支配你的下一步？"
  },
  {
    tradition: "哲学",
    quote: "思考是心智与自身进行的无声对话。",
    author: "汉娜·阿伦特",
    source: "受其思考著作启发的思想",
    lesson: "停下来思考，会让仅凭习惯、恐惧或模仿行事变得更难。",
    question: "哪一个决定值得在回应前留出两分钟的沉默？"
  },
  {
    tradition: "道德哲学",
    quote: "注意力是对现实的一种公正。",
    author: "艾丽丝·默多克",
    source: "受其注意力哲学启发的思想",
    lesson: "看得更准确，会减少把人和事实塞进便利故事里的需要。",
    question: "因为你已经认定情况如何，而可能没有看见什么？"
  },
  {
    tradition: "认知心理学",
    quote: "自动思维是假设，而非判决。",
    author: "亚伦·贝克",
    source: "受认知疗法启发的思想",
    lesson: "念头出现得很快；不经审视就相信它们，是可选的。",
    question: "此刻最沉重的那个念头，有哪些证据支持、又有哪些证据削弱它？"
  },
  {
    tradition: "理性情绪疗法",
    quote: "当我们把偏好变成绝对要求时，不适便会增长。",
    author: "阿尔伯特·埃利斯",
    source: "受理性情绪行为疗法启发的思想",
    lesson: "你可以强烈希望某事发生，而不必断定世界不该是现在这样。",
    question: "哪里可以把‘必须’换成‘我更希望’？"
  },
  {
    tradition: "接纳与承诺疗法",
    quote: "你不需要战胜每一个念头，才能按照自己的价值观生活。",
    author: "史蒂文·C·海斯",
    source: "受接纳与承诺疗法启发的思想",
    lesson: "与每一个困难念头搏斗，可能耗尽本应服务于重要之事的能量。",
    question: "即使这个念头仍在，什么有价值的行动依然可行？"
  },
  {
    tradition: "人本主义心理学",
    quote: "如实接纳经验，会为改变打开空间。",
    author: "卡尔·罗杰斯",
    source: "受其以人为中心疗法启发的思想",
    lesson: "接纳不是认可，也不是放弃；而是从此刻真实之事开始。",
    question: "如果你暂时停止与一种感受争辩，会发生什么变化？"
  },
  {
    tradition: "心理学",
    quote: "成长需要承受‘现在的你’与‘想成为的你’之间的张力。",
    author: "卡伦·霍妮",
    source: "受其自我心理学启发的思想",
    lesson: "成熟的改变不要求完美，而要求愿意继续做学习者。",
    question: "在学习重要之事时，你可以容忍哪一种不完美？"
  },
  {
    tradition: "精神分析",
    quote: "自由始于你认出在自己内部起作用的力量。",
    author: "埃里希·弗洛姆",
    source: "受其自由著作启发的思想",
    lesson: "并非每个冲动都是命令。认出它，就为选择留出了一点余地。",
    question: "哪一个冲动，你可以注意到而不立刻服从？"
  },
  {
    tradition: "实践哲学",
    quote: "性格在微小选择的重复中形成。",
    author: "亚里士多德",
    source: "受《尼各马可伦理学》启发的思想",
    lesson: "卓越不只出现在重大决定中；它在你练习日常之事的方式里积累。",
    question: "哪一种重复的小选择会强化你的性格？"
  },
  {
    tradition: "佛教哲学",
    quote: "痛苦不可避免；对痛苦额外增加的抗争可以被观察到。",
    author: "佛教传统",
    source: "受‘两支箭’教法启发的思想",
    lesson: "有事实本身的痛苦，也有一层抗拒、愧疚或预测，我们可以学着放下。",
    question: "这份痛苦中，哪一部分是事实，哪一部分是你对事实的抗争？"
  },
  {
    tradition: "中国哲学",
    quote: "战胜自己的人，才是真正强大的人。",
    author: "老子",
    source: "《道德经》中广为人知的思想",
    lesson: "内在的力量不是掌控一切，而是不被每一个冲动或挑拨牵着走。",
    question: "今天，你可以更平静地引导哪一种自动反应？"
  },
  {
    tradition: "积极心理学",
    quote: "注意力可以被训练去觉察仍然鲜活、仍然可能的事物。",
    author: "芭芭拉·弗雷德里克森",
    source: "受拓展—建构理论启发的思想",
    lesson: "愉悦的情绪并不否认困难；它们扩展了应对困难的能力储备。",
    question: "今天哪一个美好、微小而真实的方面值得被注意？"
  },
  {
    tradition: "政治哲学",
    quote: "负责任的希望诞生于行动，而非被动等待。",
    author: "瓦茨拉夫·哈维尔",
    source: "受其随笔启发的思想",
    lesson: "希望不是乐观的预测。它是选择参与你认为可能的善。",
    question: "什么具体的举动能让今天与这份希望更一致一点？"
  },
  {
    tradition: "发展心理学",
    quote: "足够好的环境允许一个人去尝试、犯错并回到自身。",
    author: "唐纳德·温尼科特",
    source: "受其著作启发的思想",
    lesson: "你不需要理想条件才能尝试；你需要足够的安全感来开始。",
    question: "你如何能让下一步更安全、更可行一点？"
  },
  {
    tradition: "吠檀多",
    quote: "你不是川流而过的念头；你是觉察到它的那份觉知。",
    author: "拉玛那·马哈希",
    source: "受《我是谁？》教法启发的思想",
    lesson: "与其和每一个念头争辩，不如回到那份静静觉察念头升起又消逝的觉知。",
    question: "此刻，是谁在觉察占据你心头的那个念头？"
  },
  {
    tradition: "吠檀多",
    quote: "你在外寻找的，早已是你自身的本性。",
    author: "奥义书",
    source: "受《歌者奥义书》启发的思想",
    lesson: "向外寻求认可、安全感或意义是自然的；记得你内在早已拥有之物，会让这份寻找恢复恰当的比例。",
    question: "你正试图从外界获得什么，而它也许早已在你之内？"
  },
  {
    tradition: "吠檀多",
    quote: "你有权行动，但无权执着于行动的果实。",
    author: "薄伽梵歌",
    source: "《薄伽梵歌》II.47",
    lesson: "尽心做好属于你的那一部分，放下对结果的强求。行动仍属于你，结局却不然。",
    question: "哪一件任务，你可以全心去做，而不把内心的平静系于结果？"
  },
  {
    tradition: "吠檀多",
    quote: "观察欲望而不变成欲望，它便会失去一部分支配力。",
    author: "尼萨伽达塔·马哈拉吉",
    source: "受《我就是那》启发的思想",
    lesson: "把欲望看作内心的天气，它便不再是一道命令。留出这一道间隙，本身就是自由。",
    question: "哪一个欲望，你现在可以注意到，却不与它融为一体？"
  },
  {
    tradition: "吠檀多",
    quote: "我们成为我们反复思考所造就的样子；因此，要留意你所想的。",
    author: "斯瓦米·维韦卡南达",
    source: "归于其演讲与著作的思想",
    lesson: "重复会在心智中刻出路径。选择把注意力放在哪里，是一种具体的自我决定。",
    question: "今天你正在重复哪一个你想打断的念头？"
  },
  {
    tradition: "吠檀多",
    quote: "你不是那变化不定的波浪；你是那始终如一的海洋。",
    author: "商羯罗",
    source: "受《分辨宝鬘》启发的思想",
    lesson: "情绪、角色和境遇像波浪一样起伏。觉察它们的那份意识，不会在其中任何一处失落。",
    question: "你正把哪一种角色或情绪误认为你自己？"
  },
  {
    tradition: "斯多葛主义",
    quote: "不要要求事情按你的意愿发生；愿它如其所是地发生，你的人生便会顺遂。",
    author: "爱比克泰德",
    source: "《手册》VIII",
    lesson: "接受事实不是赞同不义，也不是放弃行动；而是不再要求现实履行一份它从未签署的契约。",
    question: "如果你不再要求这个事实有所不同，会有什么改变？"
  },
  {
    tradition: "斯多葛主义",
    quote: "灵魂会被其思想的颜色浸染。",
    author: "马可·奥勒留",
    source: "《沉思录》V.16",
    lesson: "你在心里反复想的事不会只停留在心里：它会成为身体、目光与选择的倾向。",
    question: "今天哪一个念头值得更少的空间——哪一个又值得更多？"
  },
  {
    tradition: "斯多葛主义",
    quote: "不是我们的时间太少，而是我们浪费了太多。",
    author: "塞内加",
    source: "《论生命之短暂》1",
    lesson: "抱怨没有时间，往往掩盖着从未被平静审视过的选择。",
    question: "你在哪里花着本该用来投资的时间？"
  },
  {
    tradition: "斯多葛主义",
    quote: "把死亡放在眼前，你就绝不会怀有卑琐的念头。",
    author: "爱比克泰德",
    source: "《手册》XXI",
    lesson: "意识到有限并不病态：它让虚荣恢复比例，也让真正重要之事重新有了紧迫感。",
    question: "如果人生的这个阶段很快结束，今天还有什么仍值得你的精力？"
  },
  {
    tradition: "个体心理学",
    quote: "决定我们的不是发生了什么，而是我们赋予所发生之事的意义。",
    author: "阿尔弗雷德·阿德勒",
    source: "受个体心理学启发的思想",
    lesson: "重述一段故事不会抹去痛苦；它把选择新意义、迈出新一步的可能交还给当下。",
    question: "过去的哪一个故事，你可以用一种更真实、也更有用的方式重述？"
  },
  {
    tradition: "依恋心理学",
    quote: "带着信心探索世界，取决于知道有一个可以归返的港湾。",
    author: "约翰·鲍尔比",
    source: "受依恋理论启发的思想",
    lesson: "自主不是逆着联结建立的，而是建立在可靠的根基之上。稳固一个基地，也会增强勇气。",
    question: "在继续前行之前，你可以回到谁或哪里重新积蓄力量？"
  },
  {
    tradition: "创伤心理学",
    quote: "身体也保存着心灵还未能说出的东西。",
    author: "贝塞尔·范德考克",
    source: "受《身体从未忘记》启发的思想",
    lesson: "温柔地感受身体，可以为走出自动驾驶打开一条出路。不要勉强任何事；只是留意已经存在的。",
    question: "此刻身体里的哪一种感觉，你可以只是注意到，而不试图改变它？"
  },
  {
    tradition: "心流心理学",
    quote: "当挑战与能力达到平衡时，心流体验便会出现。",
    author: "米哈里·契克森米哈赖",
    source: "受心流心理学启发的思想",
    lesson: "把挑战调整到与当下的能力相称，比要求自己成为理想版本更有收获。从合适的那一级台阶开始。",
    question: "你可以如何调整今天挑战的大小？"
  },
  {
    tradition: "自我关怀",
    quote: "像对一个你深爱、正在学习的人那样对自己说话。",
    author: "克里斯汀·内夫",
    source: "受自我关怀研究启发的思想",
    lesson: "自我批评有时靠恐惧推动人；自我关怀则支撑努力，而不摧毁你是谁。",
    question: "哪一句苛刻的话，你可以换成对自己更公平的说法？"
  },
  {
    tradition: "认知心理学",
    quote: "我们对自己的盲点视而不见——甚至不知道自己看不见。",
    author: "丹尼尔·卡尼曼",
    source: "受《思考，快与慢》启发的思想",
    lesson: "对第一印象的自信并不证明准确。好的决定有时始于承认自己看不见什么。",
    question: "在哪里，你可以去寻求一个与第一判断相左的视角？"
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

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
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

