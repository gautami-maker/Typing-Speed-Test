let startTime = null;
let timerInterval = null;
let mistakeMap = {}; // 🔹 ADD

const paragraphs = [
  "Typing the full paragraph improves accuracy and discipline.",
  "Consistent practice builds muscle memory and confidence.",
  "Learning by building projects makes programming easier.",
  "Debugging is an essential skill for every developer.",
  "Reading documentation helps understand new technologies.",
];

const paragraphElement = document.getElementById("paragraph");
const inputElement = document.getElementById("input");
const restartButton = document.getElementById("restart");
const mistakesList = document.getElementById("mistakes"); // 🔹 ADD

const randomIndex = Math.floor(Math.random() * paragraphs.length);
paragraphElement.innerText = "";

const characters = paragraphs[randomIndex].split("");

characters.forEach(char => {
  const span = document.createElement("span");
  span.innerText = char;
  paragraphElement.appendChild(span);
});

function startTimer() {
  startTime = new Date();

  timerInterval = setInterval(() => {
    const elapsedTime =
      Math.floor((new Date() - startTime) / 1000);
    document.getElementById("time").innerText = elapsedTime;
  }, 1000);
}

inputElement.addEventListener("input", () => {

  if (!startTime) {
    startTimer();
  }

  const paragraphSpans = paragraphElement.querySelectorAll("span");
  const typedChars = inputElement.value.split("");
  let correctCount = 0;

  paragraphSpans.forEach((span, index) => {
    if (typedChars[index] == null) {
      span.classList.remove("correct", "wrong");
    } 
    else if (typedChars[index] === span.innerText) {
      span.classList.add("correct");
      span.classList.remove("wrong");
      correctCount++;
    } 
    else {
      span.classList.add("wrong");
      span.classList.remove("correct");

      // 🔹 ADD (1 line of logic)
      mistakeMap[span.innerText] =
        (mistakeMap[span.innerText] || 0) + 1;
    }
  });

  const accuracy =
    typedChars.length === 0
      ? 0
      : Math.round((correctCount / typedChars.length) * 100);

  document.getElementById("accuracy").innerText = accuracy;

  if (typedChars.length === paragraphSpans.length) {
    finishTest();
  }
});

function finishTest() {
  clearInterval(timerInterval);
  inputElement.disabled = true;

  const minutes = (new Date() - startTime) / 60000;
  const words = inputElement.value.length / 5;
  const wpm = Math.round(words / minutes);

  document.getElementById("wpm").innerText = wpm;

  showMistakes(); // 🔹 ADD
}

// 🔹 ADD (small helper function only)
function showMistakes() {
  mistakesList.innerHTML = "";

  Object.entries(mistakeMap)
    .sort((a, b) => b[1] - a[1])
    .forEach(([char, count]) => {
      const li = document.createElement("li");
      li.innerText = `'${char}' → ${count} times`;
      mistakesList.appendChild(li);
    });
}

restartButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  startTime = null;
  mistakeMap = {}; // 🔹 RESET

  inputElement.value = "";
  inputElement.disabled = false;

  document.getElementById("time").innerText = 0;
  document.getElementById("wpm").innerText = 0;
  document.getElementById("accuracy").innerText = 0;
  mistakesList.innerHTML = ""; // 🔹 RESET

  paragraphElement.innerHTML = "";

  const randomIndex = Math.floor(Math.random() * paragraphs.length);
  const characters = paragraphs[randomIndex].split("");

  characters.forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    paragraphElement.appendChild(span);
  });
});
