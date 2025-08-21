const wordList = [
  "BOOK", "FISH", "STAR", "MOON", "LOVE", "WIND", "FIRE", "SNOW",
  "COLD", "WARM", "BLUE", "DARK", "GOOD", "FAST", "TREE", "ROAD",
  "GAME", "PLAN", "WORK", "WALK", "SING", "JUMP", "RUN", "CHAT",
  "MAIL", "PLAY", "OPEN", "HIDE", "LOOK", "LAMP"
];

document.addEventListener("DOMContentLoaded", () => {
  const word = getRandomWord();
  const maxMistakes = 6;
  let mistakes = 0;
  let guessed = [];

  const endingbox = document.querySelector(".endingbox");
  const restartBtn = document.querySelector(".restart");
  const wordContainer = document.querySelector(".word-container");
  const keyboardRows = {
    row1: document.querySelector(".row1"),
    row2: document.querySelector(".row2"),
    row3: document.querySelector(".row3"),
  };
  const bodyParts = [
    document.querySelector(".bodypartss1"),
    document.querySelector(".bodypartss2"),
    document.querySelector(".bodypartss3"),
    document.querySelector(".bodypartss4"),
    document.querySelector(".bodypartss5"),
    document.querySelector(".bodypartss6"),
  ];

  endingbox.style.display = "none";
  restartBtn.style.display = "none";

  function getRandomWord() {
    return wordList[Math.floor(Math.random() * wordList.length)];
  }

  const alphabet = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"]
  ];

  alphabet.forEach((row, index) => {
    const rowClass = `row${index + 1}`;
    row.forEach(letter => {
      const btn = document.createElement("button");
      btn.textContent = letter;
      btn.classList.add("key");
      btn.addEventListener("click", () => handleGuess(letter, btn));
      keyboardRows[rowClass].appendChild(btn);
    });
  });

  function displayWord() {
    wordContainer.innerHTML = word
      .split("")
      .map(letter => (guessed.includes(letter) ? letter : "_"))
      .join(" ");
  }

  function handleGuess(letter, button) {
    button.disabled = true;

    if (word.includes(letter)) {
      guessed.push(letter);
      displayWord();
      checkWin();
    } else {
      mistakes++;
      if (mistakes <= maxMistakes) {
        bodyParts[mistakes - 1].style.display = "block";
      }
      checkLose();
    }
  }

  function showEnding(message) {
    endingbox.style.display = "flex";
    endingbox.innerHTML = `<div>${message}</div>`;
    endingbox.appendChild(restartBtn);
  }

  function showRestartButton() {
    restartBtn.style.display = "flex";
    restartBtn.addEventListener("click", () => {
      window.location.reload();
    });
  }

  function checkWin() {
    const won = word.split("").every(letter => guessed.includes(letter));
    if (won) {
      setTimeout(() => {
        showEnding("congratulations!");
        showRestartButton();
      }, 100);
    }
  }

  function checkLose() {
    if (mistakes >= maxMistakes) {
      setTimeout(() => {
        showEnding(`BYE: ${word}`);
        revealWord();
        showRestartButton();
      }, 100);
    }
  }

  function revealWord() {
    wordContainer.innerHTML = word.split("").join(" ");
  }

  displayWord();
});
