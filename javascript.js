

function drawNumber() {
    return Math.floor(Math.random() * 3);
}

function getComputerChoice() {

    let number = drawNumber();
    let choice;

    if (number === 0) {
        choice = "rock";
    } else if (number === 1) {
        choice = "paper";
    } else {
        choice = "scissors";
    }

    return choice;
}

function getHumanChoice() {

    return prompt("Choose rock, paper or scissors");
}

function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    let isGameOver = false;

    function playRound(humanChoice, computerChoice) {

        if (isGameOver === true) {
            return;
        }

        if (humanChoice === computerChoice) {
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `it's a tie!\nScore: ${humanScore} : ${computerScore}`;


        } else if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `You lose! Paper beats rock.\nScore: ${humanScore} : ${computerScore}`;

        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `You win! Rock beats scissors.\nScore: ${humanScore} : ${computerScore}`;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `You win! Paper beats rock.\nScore: ${humanScore} : ${computerScore}`;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `You lose! Scissors beat paper.\nScore: ${humanScore} : ${computerScore}`;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `You win! Scissors beat paper.\nScore: ${humanScore} : ${computerScore}`;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = `You lose! Rock beats scissors.\nScore: ${humanScore} : ${computerScore}`;
        }

        if (humanScore === 5) {
            isGameOver = true;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "Congratulations! You win the game";
        }

        else if (computerScore === 5) {
            isGameOver = true;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "Sorry! You lose";


        }

    }

    const rockBtn = document.querySelector("#rock");
    const paperBtn = document.querySelector("#paper");
    const scissorsBtn = document.querySelector("#scissors");

    rockBtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
    paperBtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
    scissorsBtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));


}
playGame();