let scores = JSON.parse(localStorage.getItem("scores")) || [0, 0, 0];
let roundCounter = 0; // hidden counter

function updateScoreboard() {
  document.querySelector('.wins').innerText = scores[0];
  document.querySelector('.losses').innerText = scores[1];
  document.querySelector('.ties').innerText = scores[2];
}

window.onload = updateScoreboard;

function playGame(playerMove) {
  const choices = ['rock', 'paper', 'scissor'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = '';
  if (playerMove === computerChoice) {
    result = 'Tie';
    scores[2]++;
  } else if (
    (playerMove === 'rock' && computerChoice === 'scissor') ||
    (playerMove === 'paper' && computerChoice === 'rock') ||
    (playerMove === 'scissor' && computerChoice === 'paper')
  ) {
    result = 'You win';
    scores[0]++;
  } else {
    result = 'You lose';
    scores[1]++;
  }

  const moveIcons = {
    rock: "images/rock-emoji.png",
    paper: "images/paper-emoji.png",
    scissor: "images/scissors-emoji.png"
  };

  document.querySelector('.move').innerHTML = result;
  document.querySelector('.result').innerHTML =
    `You picked <img src="${moveIcons[playerMove]}" class="result-icon">, 
     Computer chose <img src="${moveIcons[computerChoice]}" class="result-icon">`;

  updateScoreboard();
  localStorage.setItem("scores", JSON.stringify(scores));

  // Increment hidden counter
  roundCounter++;

  // Every 10 rounds, show overall winner and reset
  if (roundCounter === 10) {
    let overallMessage = '';
    if (scores[0] > scores[1]) {
      overallMessage = 'After 10 rounds: You are winning overall 🎉';
    } else if (scores[1] > scores[0]) {
      overallMessage = 'After 10 rounds: Computer is winning overall 🤖';
    } else {
      overallMessage = "After 10 rounds: It's a draw (ignoring ties).";
    }
    document.querySelector('.overall-winner').innerText = overallMessage;

    // Reset for next loop
    scores = [0, 0, 0];
    roundCounter = 0;
    localStorage.setItem("scores", JSON.stringify(scores));
    updateScoreboard();
  }
}

function resetScores() {
  scores = [0, 0, 0];
  roundCounter = 0;
  localStorage.setItem("scores", JSON.stringify(scores));
  updateScoreboard();
  document.querySelector('.overall-winner').innerText = '';
}
