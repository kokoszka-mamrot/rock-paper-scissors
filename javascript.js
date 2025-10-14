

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
            console.log("it's a tie!");

        } else if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore += 1;
            console.log("You lose! Paper beats rock.");
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore += 1;
            console.log("You win! Rock beats scissors.");
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore += 1;
            console.log("You win! Paper beats rock.");
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore += 1;
            console.log("You lose! Scissors beat paper");
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore += 1;
            console.log("You win! Scissors beat paper.");
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore += 1;
            console.log("You lose! Rock beats scissors.");
        }
    }
    //Round 1
    const humanSelection1 = getHumanChoice().toLowerCase();
    const computerSelection1 = getComputerChoice();

    playRound(humanSelection1, computerSelection1);
    console.log("1st round" + " " + "human:" + humanScore, "computer:" + computerScore);
    //Round 2
    const humanSelection2 = getHumanChoice().toLowerCase();
    const computerSelection2 = getComputerChoice();

    playRound(humanSelection2, computerSelection2);
    console.log("2nd round" + " " + "human:" + humanScore, "computer:" + computerScore);
    //Round 3
    const humanSelection3 = getHumanChoice().toLowerCase();
    const computerSelection3 = getComputerChoice();

    playRound(humanSelection3, computerSelection3);
    console.log("3rd round" + " " + "human:" + humanScore, "computer:" + computerScore);
    //Round 4
    const humanSelection4 = getHumanChoice().toLowerCase();
    const computerSelection4 = getComputerChoice();

    playRound(humanSelection4, computerSelection4);
    console.log("4th round" + " " + "human:" + humanScore, "computer:" + computerScore);
    //Round 5
    const humanSelection5 = getHumanChoice().toLowerCase();
    const computerSelection5 = getComputerChoice();

    playRound(humanSelection5, computerSelection5);
    console.log("5th round" + " " + "human:" + humanScore, "computer:" + computerScore);


    if (humanScore > computerScore) {
        console.log("Congratulations! You win the game");
    } else if (humanScore < computerScore) {
        console.log("Sorry! You lose");
    } else if (humanScore === computerScore) {
        console.log("it's a tie!");
    }

}

playGame();
