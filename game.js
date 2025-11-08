const MAX_GUESSES = 6;
const WORD_LIST = [
  "code",
  "game",
  "play",
  "test",
  "word",
  "java",
  "node",
  "html",
];

let gameState;

const initGame = () => {
  const word = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
  gameState = {
    word,
    guessedLetters: [],
    remaining: MAX_GUESSES,
    display: Array(word.length).fill("_"),
    won: false,
  };

  alert(
    `🎮 WORD GUESSER 🎮\n\nGuess the 4-letter word!\nYou have ${MAX_GUESSES} guesses.\nLet's start!`,
  );
};

const validateInput = (input) => {
  if (input === null) return { valid: false, cancelled: true };

  input = input.toLowerCase().trim();
  if (!input) return { valid: false, message: "Input cannot be empty!" };
  if (input.length !== 1)
    return { valid: false, message: "Enter exactly one letter!" };
  if (!/[a-z]/.test(input))
    return { valid: false, message: "Enter a letter only!" };
  if (gameState.guessedLetters.includes(input))
    return { valid: false, message: "You already guessed that letter!" };

  return { valid: true, input };
};

const updateDisplay = (guess) => {
  let found = false;
  [...gameState.word].forEach((ch, i) => {
    if (ch === guess) {
      gameState.display[i] = guess;
      found = true;
    }
  });
  if (!found) gameState.remaining--;
  gameState.guessedLetters.push(guess);
};

const checkWin = () => !gameState.display.includes("_");

const playGame = () => {
  while (gameState.remaining > 0 && !gameState.won) {
    const input = prompt(`
Word: ${gameState.display.join(" ")}
Guessed: ${gameState.guessedLetters.join(", ") || "None"}
Guesses left: ${gameState.remaining}

Enter a letter:`);

    const v = validateInput(input);
    if (v.cancelled) {
      if (confirm("Are you sure you want to quit?")) {
        alert("Game cancelled!");
        return;
      }
    } else if (v.valid) {
      updateDisplay(v.input);
      gameState.won = checkWin();
    } else {
      alert("❌ " + v.message);
    }
  }

  if (gameState.won) {
    alert(`🎉 YOU WON! The word was ${gameState.word.toUpperCase()}!`);
  } else {
    alert(`😞 GAME OVER! The word was ${gameState.word.toUpperCase()}.`);
  }
};

const startGame = () => {
  do {
    initGame();
    playGame();
  } while (confirm("Play again?"));
  alert("Thanks for playing! 👋");
};

startGame();
