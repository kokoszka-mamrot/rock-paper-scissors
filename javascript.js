console.log("Hello World")

function drawNumber() {
    return Math.floor(Math.random() * 3);
}

function computerChoice() {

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

console.log(computerChoice());

function humanChoice() {

    return prompt("Choose rock, paper or scissors");
}

console.log(humanChoice());