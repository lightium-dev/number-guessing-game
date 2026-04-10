let secretNumber;
let attempts;

const input = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const playAgainBtn = document.getElementById("playAgain");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const historyList = document.getElementById("history");


function initGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;

  message.textContent = "";
  attemptsDisplay.textContent = 0;
  historyList.innerHTML = "";

  input.value = "";
  input.disabled = false;
  submitBtn.disabled = false;

  playAgainBtn.style.display = "none";
  input.classList.remove("win");
}


function checkGuess() {
  const guess = Number(input.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "Enter a number between 1 and 100";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;


  const li = document.createElement("li");
  li.textContent = `Guess ${attempts}: ${guess}`;
  historyList.appendChild(li);


  if (guess > secretNumber) {
    message.textContent = "Too high!";
    message.className = "high";
  } else if (guess < secretNumber) {
    message.textContent = "Too low!";
    message.className = "low";
  } else {
    message.textContent = `🎉 Correct! You guessed it in ${attempts} attempts`;
    message.className = "correct";

    input.disabled = true;
    submitBtn.disabled = true;

    input.classList.add("win");

    playAgainBtn.style.display = "inline-block";
  }

  input.value = "";
}

submitBtn.addEventListener("click", checkGuess);
playAgainBtn.addEventListener("click", initGame);


initGame();
