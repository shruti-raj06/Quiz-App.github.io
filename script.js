const questions = [
  {
    q: "Which css property controls the space inside an element?",
    options: ["margin","padding","spacing"],
    answer: 1
  },
  {
    q: "Which function is used to display a message box in JavaScript?",
    options: ["Message()", "alert()", "Popup()"],
    answer: 1
  },
  {
    q: "Which is used for web logic?",
    options: ["Python", "JavaScript", "C++"],
    answer: 1
  },
  {
    q:"Which keyword is used to declare a variable in JavaScript?",
    options:["var","let","both"],
    answer:2
  },
  {
    q:"Which data type is NOT supported by JavaScript?",
    options:["number","string","char"],
    answer:2
  }
];

// Randomize questions
questions.sort(() => Math.random() - 0.5);

let index = 0;
let score = 0;
let time = 10;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

function loadQuestion() {
  clearInterval(timer);
  time = 10;
  startTimer();

  const current = questions[index];
  questionEl.textContent = current.q;
  optionsEl.innerHTML = "";

  current.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    optionsEl.appendChild(btn);
  });

  progressBar.style.width = ((index + 1) / questions.length) * 100 + "%";
}

function checkAnswer(selected) {
  if (selected === questions[index].answer) {
    score++;
    scoreEl.textContent = "Score: " + score;
  }
  nextQuestion();
}

function startTimer() {
  timerEl.textContent = "Time: " + time;
  timer = setInterval(() => {
    time--;
    timerEl.textContent = "Time: " + time;
    if (time === 0) nextQuestion();
  }, 1000);
}

function nextQuestion() {
  clearInterval(timer);
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
    clearInterval(timer);
  if (index > 0) {
    index--;
    loadQuestion();
  }
}

function resetQuiz() {
  clearInterval(timer);
  index = 0;
  score = 0;
  time = 10;

  scoreEl.textContent = "Score: 0";
  progressBar.style.width = "0%";

  document.getElementById("result").classList.add("hidden");
  document.querySelector(".quiz-container").classList.remove("hidden");

  loadQuestion();
}


function showResult() {
  document.querySelector(".quiz-container").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("final-score").textContent =
    `Your Score: ${score} / ${questions.length}`;

  let highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }

  document.getElementById("high-score").textContent =
    `High Score: ${highScore}`;
}

document.getElementById("next").onclick = nextQuestion;
document.getElementById("prev").onclick = prevQuestion;
document.getElementById("reset").onclick = resetQuiz;
document.getElementById("start-btn").onclick = function () {
  document.getElementById("start-screen").classList.add("hidden");
  document.querySelector(".quiz-container").classList.remove("hidden");
  loadQuestion();
};





