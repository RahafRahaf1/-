const stages = [
  { type: "arabic", question: "رتب الحروف لتكوين كلمة جسر", answer: "جسر", options: ["جس","ر","جسر","سجر"] },
  { type: "math", question: "إذا معي 4 تفاحات وأختي 2، كم المجموع؟", answer: "6", options: ["4","5","6","7"] },
  { type: "science", question: "ما هذا الحيوان؟", answer: "أسد", options: ["أسد","قطة","فيل","جمل"] },
  // ... أضيفي هنا أكثر من 50 مرحلة متنوعة بين: العربية، الرياضيات، العلوم، الدين
];

let currentStage = 0;
let points = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const pointsEl = document.getElementById("points");
const nextBtn = document.getElementById("next-btn");

function loadStage() {
    const stage = stages[currentStage];
    questionEl.textContent = stage.question;
    optionsEl.innerHTML = "";
    stage.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.addEventListener("click", () => selectAnswer(opt));
        optionsEl.appendChild(btn);
    });
    nextBtn.style.display = "none";
}

function selectAnswer(answer) {
    const stage = stages[currentStage];
    if(answer === stage.answer){
        points += 10;
        alert("✅ إجابة صحيحة! احصلي على 10 نقاط");
    } else {
        alert("❌ إجابة خاطئة، حاولي مرة أخرى");
        return; // لا ينتقل للمراحل التالية
    }
    pointsEl.textContent = points;
    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentStage++;
    if(currentStage >= stages.length){
        alert("🎉 مبروك! انتهت المغامرة التعليمية. نقاطك: " + points);
        currentStage = 0;
        points = 0;
    }
    loadStage();
});

loadStage();