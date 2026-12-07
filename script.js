const choices = ["rock", "paper", "scissors"];
const emoji = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️",
};
const beats = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const roundLabelElement = document.querySelector("#round-label");
const resultElement = document.querySelector("#result");
const roundDetailElement = document.querySelector("#round-detail");
const movesElement = document.querySelector("#moves");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.querySelector("#reset");

let playerScore = 0;
let computerScore = 0;
let gameOver = false;

function playRound(playerChoice) {
  if (gameOver) return;

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  let outcome;

  if (playerChoice === computerChoice) {
    outcome = "tie";
    roundLabelElement.textContent = "IT'S A TIE";
    resultElement.textContent = "A close match";
    roundDetailElement.textContent = "Nobody scores this round.";
  } else if (beats[playerChoice] === computerChoice) {
    outcome = "win";
    playerScore += 1;
    roundLabelElement.textContent = "YOU WIN THE ROUND";
    resultElement.textContent = `${capitalize(playerChoice)} beats ${computerChoice}`;
    roundDetailElement.textContent = "Nice move. Keep it going!";
  } else {
    outcome = "lose";
    computerScore += 1;
    roundLabelElement.textContent = "COMPUTER WINS THE ROUND";
    resultElement.textContent = `${capitalize(computerChoice)} beats ${playerChoice}`;
    roundDetailElement.textContent = "The computer takes this one.";
  }

  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  showMoves(playerChoice, computerChoice);

  if (playerScore === 5 || computerScore === 5) {
    gameOver = true;
    roundLabelElement.textContent = "MATCH COMPLETE";
    resultElement.textContent = playerScore === 5 ? "You won the game!" : "Computer won the game";
    roundDetailElement.textContent = "Reset the game to play again.";
    choiceButtons.forEach((button) => {
      button.disabled = true;
    });
  }
}

function showMoves(playerChoice, computerChoice) {
  movesElement.innerHTML = `
    <span class="move-emoji" aria-label="You chose ${playerChoice}">${emoji[playerChoice]}</span>
    <span class="versus" aria-hidden="true">VS</span>
    <span class="move-emoji" aria-label="Computer chose ${computerChoice}">${emoji[computerChoice]}</span>
  `;
}

function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  gameOver = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  roundLabelElement.textContent = "READY?";
  resultElement.textContent = "Choose your move";
  roundDetailElement.textContent = "The first to score 5 points wins.";
  movesElement.innerHTML = `
    <span class="move-placeholder">?</span>
    <span class="versus" aria-hidden="true">VS</span>
    <span class="move-placeholder">?</span>
  `;
  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetButton.addEventListener("click", resetGame);
