let score = 0;
let correctAnswer = 0;

function generateQuestion() {
  let a = Math.floor(Math.random() * 10);
  let b = Math.floor(Math.random() * 10);
  let c = Math.floor(Math.random() * 10);

  let operators = ["+", "-", "*", "/"];
  let op1 = operators[Math.floor(Math.random() * 4)];
  let op2 = operators[Math.floor(Math.random() * 4)];

  let question = `${a} ${op1} ${b} ${op2} ${c}`;

  // Evaluate using BODMAS
  correctAnswer = eval(question);

  document.getElementById("question").innerText = question;

  generateOptions(correctAnswer);
}

function generateOptions(answer) {
  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  let options = [answer];

  while (options.length < 3) {
    let random = Math.floor(Math.random() * 20);
    if (!options.includes(random)) {
      options.push(random);
    }
  }

  options.sort(() => Math.random() - 0.5);

  options.forEach((opt) => {
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.className = "w-full bg-gray-200 p-2 rounded";

    btn.onclick = () => checkAnswer(opt);

    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  let result = document.getElementById("result");

  if (selected == correctAnswer) {
    result.innerText = "✅ Correct!";
    score++;
  } else {
    result.innerText = "❌ Wrong!";
  }

  document.getElementById("score").innerText = score;
}

function nextQuestion() {
  document.getElementById("result").innerText = "";
  generateQuestion();
}

// Start game
generateQuestion();
