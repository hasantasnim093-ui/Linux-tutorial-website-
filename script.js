// ---- Quiz ----
const questions = [
  { q: "Which command shows where you are?", options: ["pwd", "ls", "cd"], answer: 0 },
  { q: "Which command lists files in a folder?", options: ["mkdir", "ls", "rm"], answer: 1 },
  { q: "Which command creates a new folder?", options: ["touch", "cd", "mkdir"], answer: 2 },
  { q: "Which command creates an empty file?", options: ["touch", "pwd", "ls"], answer: 0 },
  { q: "Which command deletes a file?", options: ["cd", "rm", "mkdir"], answer: 1 }
];

const quizDiv = document.getElementById("quiz");
if (quizDiv) {
  questions.forEach((item, i) => {
    let html = `<div class="quiz-question"><p><strong>${i + 1}. ${item.q}</strong></p>`;
    item.options.forEach((opt, j) => {
      html += `<div class="form-check">
        <input class="form-check-input" type="radio" name="q${i}" id="q${i}o${j}" value="${j}">
        <label class="form-check-label" for="q${i}o${j}">${opt}</label></div>`;
    });
    quizDiv.innerHTML += html + "</div>";
  });

  document.getElementById("submit-quiz").addEventListener("click", () => {
    let score = 0;
    questions.forEach((item, i) => {
      const picked = document.querySelector(`input[name="q${i}"]:checked`);
      if (picked && Number(picked.value) === item.answer) score++;
    });
    document.getElementById("result").textContent =
      `You got ${score} out of ${questions.length}.`;
  });
}

// ---- PWA: register the service worker ----
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}