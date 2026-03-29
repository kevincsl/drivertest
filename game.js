const QUESTION_COUNT = 10;

const questionBank = [
  {
    statement: "柴油引擎的進氣行程吸入的是純空氣，靠壓縮後的高溫使燃料著火。",
    answer: true,
    category: "柴油引擎",
    explanation: "柴油引擎是壓縮點火，不是靠火星塞點火。"
  },
  {
    statement: "預熱塞的用途是讓冷車更容易發動，不是行駛中的助燃裝置。",
    answer: true,
    category: "柴油引擎",
    explanation: "預熱塞主要協助冷車起動。"
  },
  {
    statement: "燃油濾清器的主要功能是濾除雜質與水分。",
    answer: true,
    category: "柴油引擎",
    explanation: "燃油濾清器用來保護噴油系統。"
  },
  {
    statement: "柴油車冒黑煙通常不是正常現象，可能與噴油嘴不良、超載或急加速有關。",
    answer: true,
    category: "柴油引擎",
    explanation: "黑煙通常代表燃燒不完全。"
  },
  {
    statement: "氣壓煞車管路漏氣或氣壓不足時，彈簧煞車會自動煞住。",
    answer: true,
    category: "煞車系統",
    explanation: "彈簧煞車是安全機構。"
  },
  {
    statement: "連續踩放煞車踏板可以增加貯氣箱空氣，因此是正確的操作。",
    answer: false,
    category: "煞車系統",
    explanation: "連續踩放只會浪費貯氣箱空氣。"
  },
  {
    statement: "來令片磨損會讓煞車踏板行程增大，並可能造成煞車減退。",
    answer: true,
    category: "煞車系統",
    explanation: "來令片磨損會影響煞車效果。"
  },
  {
    statement: "裝有 ABS 的汽車在緊急煞車時，方向操控性通常較佳。",
    answer: true,
    category: "煞車系統",
    explanation: "ABS 可減少車輪鎖死風險。"
  },
  {
    statement: "從踩煞車到車子完全停止的距離，叫做反應距離。",
    answer: false,
    category: "煞車系統",
    explanation: "那是煞車距離，不是反應距離。"
  },
  {
    statement: "胎壓應在輪胎常溫時量測與調整。",
    answer: true,
    category: "輪胎與車輪",
    explanation: "輪胎過熱時胎壓會偏高。"
  },
  {
    statement: "粗紋輪胎會降低滾動阻力。",
    answer: false,
    category: "輪胎與車輪",
    explanation: "粗紋輪胎通常會增加滾動阻力。"
  },
  {
    statement: "後輪雙胎併裝時，新舊胎併用的新胎通常裝在外側。",
    answer: true,
    category: "輪胎與車輪",
    explanation: "這是常見的配胎原則。"
  },
  {
    statement: "輪胎發熱時可以立刻潑冷水快速降溫。",
    answer: false,
    category: "輪胎與車輪",
    explanation: "輪胎發熱時不可潑冷水。"
  },
  {
    statement: "汽車超重會影響轉向機構，並增加行車風險。",
    answer: true,
    category: "輪胎與車輪",
    explanation: "超重會讓操控與磨耗惡化。"
  },
  {
    statement: "差速器可以讓內外輪以不同速度行駛。",
    answer: true,
    category: "輪胎與車輪",
    explanation: "轉彎時內外輪轉速不同。"
  },
  {
    statement: "手排車踩下離合器後，引擎與傳動系統會分開。",
    answer: true,
    category: "傳動與變速",
    explanation: "離合器的作用就是接合與分離動力。"
  },
  {
    statement: "由前進檔換入倒檔前，可以不必等車輛完全停止。",
    answer: false,
    category: "傳動與變速",
    explanation: "前進與倒檔切換前必須先停車。"
  },
  {
    statement: "大型車自動變速箱的使用方式與小型車類似，仍需依路況選擇適當速度與檔位。",
    answer: true,
    category: "傳動與變速",
    explanation: "自排車也要依路況正確操作。"
  },
  {
    statement: "引擎熄火後，動力轉向會讓方向盤更輕。",
    answer: false,
    category: "傳動與轉向",
    explanation: "引擎熄火後方向盤通常會變重。"
  },
  {
    statement: "動力轉向若液壓輔助失效，車子通常仍可行駛，但方向盤會變重。",
    answer: true,
    category: "傳動與轉向",
    explanation: "輔助失效不代表完全不能轉向。"
  },
  {
    statement: "節溫器可以縮短引擎溫熱時間。",
    answer: true,
    category: "冷卻系統",
    explanation: "節溫器能幫助引擎快速達到工作溫度。"
  },
  {
    statement: "水冷式引擎沒有冷卻水仍可以正常發動。",
    answer: false,
    category: "冷卻系統",
    explanation: "缺乏冷卻水不應發動。"
  },
  {
    statement: "冷卻水足夠就代表引擎不會過熱。",
    answer: false,
    category: "冷卻系統",
    explanation: "過熱還可能來自節溫器、風扇等問題。"
  },
  {
    statement: "檢查引擎機油時，車子應停在平坦地面且引擎停止。",
    answer: true,
    category: "冷卻與潤滑",
    explanation: "這樣才能較準確量測油位。"
  },
  {
    statement: "機油變成乳白色，可能表示冷卻水混入機油。",
    answer: true,
    category: "冷卻與潤滑",
    explanation: "這通常代表需要進廠檢修。"
  },
  {
    statement: "排氣渦輪增壓器是以引擎機油潤滑。",
    answer: true,
    category: "冷卻與潤滑",
    explanation: "渦輪有潤滑與冷卻需求。"
  },
  {
    statement: "拆下節溫器可以節省燃料消耗，還能延長引擎壽命。",
    answer: false,
    category: "冷卻與潤滑",
    explanation: "拆下節溫器反而可能增加問題。"
  },
  {
    statement: "裝有觸媒轉換器的汽車，行駛後不宜停放在草地或易燃物上。",
    answer: true,
    category: "排氣與觸媒",
    explanation: "高溫部位有引發火災的風險。"
  },
  {
    statement: "汽油車排放黑煙是正常現象。",
    answer: false,
    category: "排氣與觸媒",
    explanation: "黑煙通常代表異常燃燒。"
  },
  {
    statement: "三元觸媒轉換器的目的，是降低一氧化碳、碳化氫與氮氧化物排放。",
    answer: true,
    category: "排氣與觸媒",
    explanation: "它的作用是減少空氣污染。"
  },
  {
    statement: "電瓶液不足時，應添加蒸餾水。",
    answer: true,
    category: "電系與電瓶",
    explanation: "一般不直接加自來水。"
  },
  {
    statement: "起動馬達每次使用最好不要超過 10 到 15 秒。",
    answer: true,
    category: "電系與電瓶",
    explanation: "避免過熱與過度耗電。"
  },
  {
    statement: "高壓線圈是用來降壓，不是升壓。",
    answer: false,
    category: "電系與點火",
    explanation: "高壓線圈就是用來升壓。"
  },
  {
    statement: "分電盤的功用是將高壓電依點火順序分送到每一缸火星塞。",
    answer: true,
    category: "電系與點火",
    explanation: "這是傳統點火系統的功能。"
  },
  {
    statement: "電瓶正負極接錯，可能損壞車上電器用品。",
    answer: true,
    category: "電系與電瓶",
    explanation: "接錯極性風險很高。"
  },
  {
    statement: "夜間黑暗處檢查電瓶液時，可以直接用打火機照明。",
    answer: false,
    category: "電系與安全",
    explanation: "明火在電瓶附近非常危險。"
  },
  {
    statement: "火星塞瓷芯積黑炭，可能表示高壓電點火微弱或混合氣過濃。",
    answer: true,
    category: "電系與點火",
    explanation: "火星塞顏色可反映引擎狀況。"
  },
  {
    statement: "引擎發動後，各部電器用電可由發電機供給。",
    answer: true,
    category: "電系與發電",
    explanation: "發電機會接手供電與充電。"
  },
  {
    statement: "保險絲燒斷時，可以用銅線代替。",
    answer: false,
    category: "電系與安全",
    explanation: "這會失去保護作用，非常危險。"
  },
  {
    statement: "點煙器座可以任意增設而不用考慮負載。",
    answer: false,
    category: "電系與安全",
    explanation: "額外用電設備需注意電路負載。"
  },
  {
    statement: "汽車陷入泥沼時，不應用高速檔脫困。",
    answer: true,
    category: "行車安全",
    explanation: "高速檔不利於脫困，還可能傷車。"
  },
  {
    statement: "拖吊汽車時，應將驅動車輪吊離地面。",
    answer: true,
    category: "行車安全",
    explanation: "可避免傳動系統受損。"
  },
  {
    statement: "自排車起動引擎時，排檔桿應在 P 檔或 N 檔。",
    answer: true,
    category: "行車安全",
    explanation: "這是防暴衝的基本原則。"
  },
  {
    statement: "自排車下陡坡時應排入較低檔位。",
    answer: true,
    category: "行車安全",
    explanation: "可利用引擎煞車輔助控制車速。"
  },
  {
    statement: "汽車行駛中常踩離合器踏板，會加速離合器片磨損。",
    answer: true,
    category: "行車安全",
    explanation: "離合器不是拿來一直踩著的。"
  },
  {
    statement: "引擎運轉中副水箱液面愈來愈低，屬於正常現象。",
    answer: false,
    category: "冷卻系統",
    explanation: "液面持續下降通常表示有異常。"
  },
  {
    statement: "行車中若黑煙、藍白煙、煞車變軟或 ABS 燈亮，應優先停車檢查。",
    answer: true,
    category: "行車安全",
    explanation: "這些都是需要重視的警訊。"
  }
];

const state = {
  deck: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  finished: false,
  locked: false,
  history: []
};

const quizCard = document.getElementById("quizCard");
const categoryPill = document.getElementById("categoryPill");
const reshuffleBtn = document.getElementById("reshuffleBtn");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const streakText = document.getElementById("streakText");
const progressBarFill = document.getElementById("progressBarFill");
const trueBtn = document.getElementById("trueBtn");
const falseBtn = document.getElementById("falseBtn");
const feedbackBox = document.getElementById("feedbackBox");
const feedbackIcon = document.getElementById("feedbackIcon");
const feedbackText = document.getElementById("feedbackText");
const reviewCard = document.getElementById("reviewCard");
const reviewSummary = document.getElementById("reviewSummary");
const reviewList = document.getElementById("reviewList");
const restartBtn = document.getElementById("restartBtn");

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function resetFeedback() {
  feedbackBox.classList.remove("is-correct", "is-wrong");
  feedbackIcon.textContent = "🤔";
  feedbackText.textContent = "按下「正確」或「錯誤」開始作答。";
}

function setButtonsDisabled(disabled) {
  trueBtn.disabled = disabled;
  falseBtn.disabled = disabled;
}

function updateStats() {
  progressText.textContent = `${Math.min(state.currentIndex + 1, QUESTION_COUNT)} / ${QUESTION_COUNT}`;
  scoreText.textContent = String(state.score);
  streakText.textContent = String(state.streak);
  progressBarFill.style.width = `${(state.currentIndex / QUESTION_COUNT) * 100}%`;
}

function loadQuestion() {
  if (state.currentIndex >= state.deck.length) {
    finishQuiz();
    return;
  }

  state.locked = false;
  resetFeedback();
  setButtonsDisabled(false);

  const question = state.deck[state.currentIndex];
  questionNumber.textContent = `題目 ${state.currentIndex + 1}`;
  questionText.textContent = question.statement;
  categoryPill.textContent = question.category;
  updateStats();
}

function answerQuestion(userAnswer) {
  if (state.finished || state.locked) return;

  state.locked = true;

  const question = state.deck[state.currentIndex];
  const correct = question.answer === userAnswer;

  if (correct) {
    state.score += 1;
    state.streak += 1;
    feedbackBox.classList.remove("is-wrong");
    feedbackBox.classList.add("is-correct");
    feedbackIcon.textContent = "✅";
    feedbackText.innerHTML = `答對了！<br>${question.explanation}`;
  } else {
    state.streak = 0;
    feedbackBox.classList.remove("is-correct");
    feedbackBox.classList.add("is-wrong");
    feedbackIcon.textContent = "⚠️";
    feedbackText.innerHTML = `答錯了。正確答案是 <strong>${question.answer ? "正確" : "錯誤"}</strong>。<br>${question.explanation}`;
  }

  state.history.push({
    question,
    userAnswer,
    correct
  });

  updateStats();
  setButtonsDisabled(true);

  window.setTimeout(() => {
    state.currentIndex += 1;
    progressBarFill.style.width = `${(state.currentIndex / QUESTION_COUNT) * 100}%`;
    loadQuestion();
  }, 900);
}

function finishQuiz() {
  state.finished = true;
  setButtonsDisabled(true);
  quizCard.classList.add("hidden");
  reviewCard.classList.remove("hidden");

  const wrongCount = state.history.filter((item) => !item.correct).length;
  reviewSummary.textContent = `本輪共 ${QUESTION_COUNT} 題，答對 ${state.score} 題，答錯 ${wrongCount} 題。`;

  reviewList.innerHTML = "";
  state.history.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = `review-item ${item.correct ? "correct" : "wrong"}`;
    div.innerHTML = `
      <strong>${index + 1}. ${item.question.category}</strong>
      <div>${item.question.statement}</div>
      <div>你的答案：${item.userAnswer ? "正確" : "錯誤"}｜正確答案：${item.question.answer ? "正確" : "錯誤"}</div>
    `;
    reviewList.appendChild(div);
  });
}

function startQuiz() {
  state.deck = shuffle(questionBank).slice(0, QUESTION_COUNT);
  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.finished = false;
  state.locked = false;
  state.history = [];

  quizCard.classList.remove("hidden");
  reviewCard.classList.add("hidden");
  setButtonsDisabled(false);
  progressBarFill.style.width = "0%";
  loadQuestion();
}

reshuffleBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);
trueBtn.addEventListener("click", () => answerQuestion(true));
falseBtn.addEventListener("click", () => answerQuestion(false));

document.addEventListener("keydown", (event) => {
  if (state.finished) return;
  if (event.key === "1" || event.key.toLowerCase() === "t") {
    answerQuestion(true);
  }
  if (event.key === "2" || event.key.toLowerCase() === "f") {
    answerQuestion(false);
  }
});

startQuiz();
