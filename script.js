(() => {
  const words = [
    "javascript",
    "bootstrap",
    "hangman",
    "programming",
    "developer",
    "interface",
    "function",
    "variable",
    "object",
    "document",
  ];

  let selectedWord = "";
  let guessedLetters = new Set();
  let wrongLetters = new Set();
  let maxAttempts = 6;

  const wordDisplay = document.getElementById("word");
  const lettersContainer = document.getElementById("letters");
  const wrongLettersDisplay = document.getElementById("wrong-letters");
  const remainingDisplay = document.getElementById("remaining");
  const messageDisplay = document.getElementById("message");
  const restartBtn = document.getElementById("restart-btn");

  function init() {
    guessedLetters.clear();
    wrongLetters.clear();
    remainingDisplay.textContent = maxAttempts;
    messageDisplay.textContent = "";
    restartBtn.style.display = "none";

    selectedWord = words[Math.floor(Math.random() * words.length)];
    updateWordDisplay();

    lettersContainer.innerHTML = "";
    for (let i = 65; i <= 90; i++) {
      const letter = String.fromCharCode(i);
      const btn = document.createElement("button");
      btn.classList.add("btn", "btn-outline-primary", "letter-btn");
      btn.textContent = letter;
      btn.addEventListener("click", () => handleGuess(letter.toLowerCase(), btn));
      lettersContainer.appendChild(btn);
    }

    wrongLettersDisplay.textContent = "None";
  }

  function updateWordDisplay() {
    let display = "";
    for (const char of selectedWord) {
      if (guessedLetters.has(char)) {
        display += char.toUpperCase() + " ";
      } else {
        display += "_ ";
      }
    }
    wordDisplay.textContent = display.trim();
  }

  function handleGuess(letter, btn) {
    btn.disabled = true;

    if (selectedWord.includes(letter)) {
      guessedLetters.add(letter);
      updateWordDisplay();
      checkWin();
    } else {
      wrongLetters.add(letter);
      updateWrongLetters();
      updateRemaining();
      checkLose();
    }
  }

  function updateWrongLetters() {
    if (wrongLetters.size === 0) {
      wrongLettersDisplay.textContent = "None";
    } else {
      wrongLettersDisplay.textContent = Array.from(wrongLetters)
        .map((l) => l.toUpperCase())
        .join(", ");
    }
  }

  function updateRemaining() {
    const remaining = maxAttempts - wrongLetters.size;
    remainingDisplay.textContent = remaining;
  }

  function checkWin() {
    const wordSet = new Set(selectedWord);
    let won = true;
    for (const char of wordSet) {
      if (!guessedLetters.has(char)) {
        won = false;
        break;
      }
    }
    if (won) {
      messageDisplay.textContent = "🎉 You won! Congratulations!";
      endGame();
    }
  }

  function checkLose() {
    if (wrongLetters.size >= maxAttempts) {
      messageDisplay.textContent = `😞 You lost! The word was: ${selectedWord.toUpperCase()}`;
      revealWord();
      endGame();
    }
  }

  function revealWord() {
    let display = "";
    for (const char of selectedWord) {
      display += char.toUpperCase() + " ";
    }
    wordDisplay.textContent = display.trim();
  }

  function endGame() {
    const buttons = lettersContainer.querySelectorAll("button");
    buttons.forEach((btn) => (btn.disabled = true));
    restartBtn.style.display = "inline-block";
  }

  restartBtn.addEventListener("click", init);

  init();
})();
