
const choices = document.querySelectorAll(".choice");

const statusText = document.getElementById("status");

const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");
const drawScoreText = document.getElementById("drawScore");

const historyContainer = document.getElementById("history");
const resetBtn = document.getElementById("resetBtn");

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

let matchHistory = [];

const options = ["rock", "paper", "scissors"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};


// PLAY GAME
function playGame(playerChoice) {

    const computerChoice =
        options[Math.floor(Math.random() * options.length)];

    let result = "";

    if (playerChoice === computerChoice) {
        result = "draw";
        drawScore++;
    }

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "win";
        playerScore++;
    }

    else {
        result = "loss";
        computerScore++;
    }

    // UPDATE CHOICES
    playerChoiceText.textContent =
        emojis[playerChoice] + " " + capitalize(playerChoice);

    computerChoiceText.textContent =
        emojis[computerChoice] + " " + capitalize(computerChoice);

    // UPDATE STATUS
    if (result === "win") {
        statusText.textContent = "You Won! 🎉";
    }

    else if (result === "loss") {
        statusText.textContent = "Computer Won!";
    }

    else {
        statusText.textContent = "It's a Draw!";
    }

    updateScore();

    addHistory(playerChoice, computerChoice, result);
}


// CAPITALIZE TEXT
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}


// UPDATE SCOREBOARD
function updateScore() {

    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;
    drawScoreText.textContent = drawScore;

}


// ADD MATCH HISTORY
function addHistory(player, computer, result) {

    matchHistory.unshift({
        player,
        computer,
        result
    });

    if (matchHistory.length > 10) {
        matchHistory.pop();
    }

    renderHistory();
}


// DISPLAY HISTORY
function renderHistory() {

    historyContainer.innerHTML = "";

    matchHistory.forEach((match, index) => {

        const item = document.createElement("div");

        item.className = "history-item";

        const resultText = {
            win: "You Won",
            loss: "You Lost",
            draw: "Draw"
        };

        item.innerHTML = `
            <span>#${matchHistory.length - index}</span>
            <span>${capitalize(match.player)} vs ${capitalize(match.computer)}</span>
            <span class="${match.result}">
                ${resultText[match.result]}
            </span>
        `;

        historyContainer.appendChild(item);
    });

}


// RESET GAME
function resetGame() {

    playerScore = 0;
    computerScore = 0;
    drawScore = 0;

    matchHistory = [];

    playerChoiceText.textContent = "-";
    computerChoiceText.textContent = "-";

    statusText.textContent = "Make your move!";

    historyContainer.innerHTML =
        '<p class="empty-history">No matches played yet.</p>';

    updateScore();
}


// BUTTON EVENTS
choices.forEach(button => {

    button.addEventListener("click", () => {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);

    });

});

resetBtn.addEventListener("click", resetGame);


// INITIALIZE
resetGame();
