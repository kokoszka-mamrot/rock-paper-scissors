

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

    function playRound(humanChoice, computerChoice) {

        if (humanChoice === computerChoice) {
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "it's a tie!";


        } else if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "You lose! Paper beats rock.";

        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "You win! Rock beats scissors.";
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "You win! Paper beats rock.";
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "You lose! Scissors beat paper";
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "You win! Scissors beat paper.";
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore += 1;
            const resultPrompt = document.querySelector(".results");
            resultPrompt.textContent = "You lose! Rock beats scissors.";
        }
    }

    const rockBtn = document.querySelector("#rock");
    const paperBtn = document.querySelector("#paper");
    const sccissorsBtn = document.querySelector("#sccissors");

    rockBtn.addEventListener("click", () => playRound("rock", computerChoice));
    paperBtn.addEventListener("click", () => playRound("paper", computerChoice));
    sccissorsBtn.addEventListener("click", () => playRound("sccissors", computerChoice));


    if (humanScore > computerScore) {
        console.log("Congratulations! You win the game");
    } else if (humanScore < computerScore) {
        console.log("Sorry! You lose");
    } else if (humanScore === computerScore) {
        console.log("it's a tie!");
    }

}

playGame();
