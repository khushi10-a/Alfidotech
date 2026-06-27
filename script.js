let screens = {
  welcome: document.getElementById("welcome"),
  topics: document.getElementById("topics"),
  quiz: document.getElementById("quiz"),
  result: document.getElementById("result")
};

let questionEl = document.getElementById("question");
let optionsEl = document.getElementById("options");
let timerEl = document.getElementById("timer");
let progressBar = document.getElementById("progressBar");
let progressText = document.getElementById("progressText");
let resultBox = document.getElementById("resultBox");

let current = 0;
let score = 0;
let wrong = 0;
let timer;
let time = 20;
let topic = "";

// 10+ QUESTIONS READY
const questions = {
  html: [
    {q:"HTML full form?", options:["Hyper Text Markup Language","High Text","Tool"], answer:0},
    {q:"Tag for link?", options:["<a>","<p>","<div>"], answer:0},
    {q:"HTML is?", options:["Language","Database","Server"], answer:0}
  ],
  css: [
    {q:"CSS full form?", options:["Cascading Style Sheets","Computer Style","Code System"], answer:0},
    {q:"CSS used for?", options:["Design","Logic","Storage"], answer:0},
    {q:"Property for color?", options:["color","text","bg"], answer:0}
  ],
  js: [
    {q:"JS is?", options:["Programming Language","Database","OS"], answer:0},
    {q:"File extension?", options:[".js",".css",".html"], answer:0},
    {q:"Runs on?", options:["Browser","Server only","CPU"], answer:0}
  ]
};

// SCREEN SWITCH FIX
function showTopics(){
  screens.welcome.classList.remove("active");
  screens.topics.classList.add("active");
}

function startQuiz(t){
  topic = t;
  current = 0;
  score = 0;
  wrong = 0;

  screens.topics.classList.remove("active");
  screens.quiz.classList.add("active");

  loadQuestion();
}

function loadQuestion(){
  clearInterval(timer);

  let q = questions[topic][current];

  questionEl.innerText = q.q;
  optionsEl.innerHTML = "";

  q.options.forEach((opt,i)=>{
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = ()=>check(i);
    optionsEl.appendChild(btn);
  });

  progressText.innerText = `${current+1} / ${questions[topic].length}`;

  updateProgress();
  startTimer();
}

function check(i){
  if(i === questions[topic][current].answer){
    score++;
  }else{
    wrong++;
  }
  next();
}

function next(){
  current++;

  if(current < questions[topic].length){
    loadQuestion();
  }else{
    showResult();
  }
}

// TIMER FIX
function startTimer(){
  time = 20;
  timerEl.innerText = time;

  timer = setInterval(()=>{
    time--;
    timerEl.innerText = time;

    if(time <= 0){
      wrong++;
      next();
    }
  },1000);
}

// PROGRESS FIX
function updateProgress(){
  let percent = (current / questions[topic].length) * 100;
  progressBar.style.width = percent + "%";
}

// RESULT
function showResult(){
  screens.quiz.classList.remove("active");
  screens.result.classList.add("active");

  let total = questions[topic].length;
  let percent = Math.round((score/total)*100);

  let msg =
    percent >= 80 ? "🔥 Excellent" :
    percent >= 60 ? "👍 Good" :
    percent >= 40 ? "🙂 Average" :
    "😐 Need Improvement";

  resultBox.innerHTML = `
    <p>Score: ${score}/${total}</p>
    <p>Wrong: ${wrong}</p>
    <p>Percentage: ${percent}%</p>
    <h3>${msg}</h3>
  `;
}

// RESTART
function restart(){
  screens.result.classList.remove("active");
  screens.topics.classList.add("active");
}

// HOME
function home(){
  screens.result.classList.remove("active");
  screens.welcome.classList.add("active");
}