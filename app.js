let random;
let max;
let gameActive = false;

function startGame() {
  max = document.getElementById("maxNumber").value;
  
  if (!max || max <= 0) {
    document.getElementById("message").innerText = "Please enter a valid maximum number!";
    return;
  }

  random = Math.floor(Math.random() * max) + 1;
  gameActive = true;
  document.getElementById("message").innerText = "Game started! Enter your guess below.";
  document.getElementById("guessSection").style.display = "block";
}

function checkGuess() {
  if (!gameActive) return;

  let guess = document.getElementById("guess").value;

  if (guess.toLowerCase() === "quit") {
    document.getElementById("message").innerText = "You quit the game!";
    gameActive = false;
    return;
  }

  guess = Number(guess);

  if (isNaN(guess)) {
    document.getElementById("message").innerText = "Please enter a number!";
    return;
  }

  if (guess === random) {
    document.getElementById("message").innerText = `🎉 You are right! Random number was ${random}`;
    gameActive = false;
  } else if (guess < random) {
    document.getElementById("message").innerText = "Hint: Your guess was too small!";
  } else {
    document.getElementById("message").innerText = "Hint: Your guess was too large!";
  }
}
