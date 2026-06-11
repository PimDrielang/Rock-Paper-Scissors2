const playerScoreEl = document.getElementById('player-score');
const aiScoreEl = document.getElementById('ai-score');
const statusText = document.getElementById('status-text');
const roundText = document.getElementById('round-text');
const matchText = document.getElementById('match-text');
const roundWinsText = document.getElementById('round-wins-text');
const choiceButtons = document.querySelectorAll('.choice-btn');
const resetButton = document.getElementById('reset-button');
const newMatchButton = document.getElementById('new-match-button');
const statsTiesEl = document.getElementById('stats-ties');
const statsPlayedEl = document.getElementById('stats-played');
const statsWinsEl = document.getElementById('stats-wins');
const statsLossesEl = document.getElementById('stats-losses');
const statsWinPctEl = document.getElementById('stats-winpct');
const statsLossPctEl = document.getElementById('stats-lospct');
const statsRatioEl = document.getElementById('stats-ratio');

const choiceMap = {
  1: 'rock',
  2: 'paper',
  3: 'scissors',
};
const numericChoices = [1, 2, 3];
const maxRounds = 3;
let playerMatchScore = 0;
let aiMatchScore = 0;
let playerRoundWins = 0;
let aiRoundWins = 0;
let currentRound = 0;
let totalMatches = 0;
let playerMatchesWon = 0;
let aiMatchesWon = 0;
let matchTies = 0;

function getAiChoice() {
  const randomIndex = Math.floor(Math.random() * numericChoices.length);
  return numericChoices[randomIndex];
}

function determineWinner(playerChoice, aiChoice) {
  if (playerChoice === aiChoice) {
    return 'tie';
  }

  if (
    (playerChoice === 1 && aiChoice === 3) ||
    (playerChoice === 2 && aiChoice === 1) ||
    (playerChoice === 3 && aiChoice === 2)
  ) {
    return 'player';
  }

  return 'ai';
}

function getChoiceName(choiceNumber) {
  return choiceMap[choiceNumber] || 'Unknown';
}

function updateScores() {
  playerScoreEl.textContent = playerMatchScore;
  aiScoreEl.textContent = aiMatchScore;
}

function updateMatchText() {
  matchText.textContent = `Round ${currentRound} of ${maxRounds}`;
  roundWinsText.textContent = `Round wins — You: ${playerRoundWins}, AI: ${aiRoundWins}`;
}

function setButtonsDisabled(disabled) {
  choiceButtons.forEach((button) => {
    button.disabled = disabled;
    button.style.opacity = disabled ? '0.55' : '1';
    button.style.cursor = disabled ? 'not-allowed' : 'pointer';
  });
}

function playRound(playerChoice) {
  if (currentRound >= maxRounds) {
    return;
  }

  const aiChoice = getAiChoice();
  const winner = determineWinner(playerChoice, aiChoice);
  currentRound += 1;

  if (winner === 'player') {
    playerRoundWins += 1;
    statusText.textContent = 'You win this round!';
    statusText.style.color = '#22c55e';
  } else if (winner === 'ai') {
    aiRoundWins += 1;
    statusText.textContent = 'AI wins this round!';
    statusText.style.color = '#ef4444';
  } else {
    statusText.textContent = 'It’s a tie!';
    statusText.style.color = '#f8fafc';
  }

  roundText.textContent = `You chose ${getChoiceName(playerChoice)} (${playerChoice}), AI chose ${getChoiceName(aiChoice)} (${aiChoice}).`;
  updateScores();
  updateMatchText();

  if (currentRound >= maxRounds) {
    // finalize match and update stats
    totalMatches += 1;
    if (playerRoundWins > aiRoundWins) {
      playerMatchScore += 1;
      playerMatchesWon += 1;
      statusText.textContent = 'You win the match!';
    } else if (aiRoundWins > playerRoundWins) {
      aiMatchScore += 1;
      aiMatchesWon += 1;
      statusText.textContent = 'AI wins the match!';
    } else {
      matchTies += 1;
      statusText.textContent = 'The match is a tie!';
    }
    statusText.style.color = playerRoundWins > aiRoundWins ? '#22c55e' : playerRoundWins < aiRoundWins ? '#ef4444' : '#f8fafc';
    updateScores();
    updateStats();
    setButtonsDisabled(true);
  }
}

function resetMatch() {
  playerMatchScore = 0;
  aiMatchScore = 0;
  // also clear historical match stats
  totalMatches = 0;
  playerMatchesWon = 0;
  aiMatchesWon = 0;
  matchTies = 0;
  resetRoundState();
  updateStats();
}

function resetRoundState() {
  playerRoundWins = 0;
  aiRoundWins = 0;
  currentRound = 0;
  statusText.textContent = 'Make your move to start the match.';
  statusText.style.color = '#f8fafc';
  roundText.textContent = '';
  updateScores();
  updateMatchText();
  setButtonsDisabled(false);
}

function newMatch() {
  resetRoundState();
  statusText.textContent = 'New match started.';
}

function updateStats() {
  statsPlayedEl.textContent = totalMatches;
  statsWinsEl.textContent = playerMatchesWon;
  statsLossesEl.textContent = aiMatchesWon;
  statsTiesEl.textContent = matchTies;
  const winPct = totalMatches > 0 ? Math.round((playerMatchesWon / totalMatches) * 10000) / 100 : 0;
  const lossPct = totalMatches > 0 ? Math.round((aiMatchesWon / totalMatches) * 10000) / 100 : 0;
  statsWinPctEl.textContent = `${winPct}%`;
  statsLossPctEl.textContent = `${lossPct}%`;
  statsRatioEl.textContent = `${playerMatchesWon}:${aiMatchesWon}`;
}

choiceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const playerChoice = Number(button.dataset.choice);
    playRound(playerChoice);
  });
});

resetButton.addEventListener('click', resetMatch);
newMatchButton.addEventListener('click', newMatch);

resetMatch();
