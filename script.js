// Create getComputerChoice

function getComputerChoice() {
    const randomLabel = Math.floor(Math.random() * 3);
    let compChoice;
    if (randomLabel === 0) {
        compChoice = "rock";
    }

    else if (randomLabel === 1) {
        compChoice = "paper";
    }

    else {
        compChoice = "scissors";
    }

    return compChoice;
}

// Create getHumanChoice

function getHumanChoice() {
    const userChoice = prompt("Choose rock, paper, or scissors: ");
    return userChoice;
}

// A useful function to capitalize only first letter of a string

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// The logic to play an entire game of 5 rounds

function playGame() {

    // Keep Track of the players' score

    let humanScore = 0;
    let computerScore = 0;

    // One Round

    function playRound(humanChoice, computerChoice) {

        humanChoice = humanChoice.toLowerCase().trim();
        if (humanChoice === computerChoice) {
            console.log(`It's a draw! You both chose ${humanChoice}.`);
        }

        else if ((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")) {
            console.log(`You win! ${capitalizeFirstLetter(humanChoice)} beats ${capitalizeFirstLetter(computerChoice)}.`);
            humanScore++;
        }

        else {
            console.log(`You lose! ${capitalizeFirstLetter(computerChoice)} beats ${capitalizeFirstLetter(humanChoice)}.`);
            computerScore++;
        }
        console.log(`Score - You: ${humanScore} | Computer: ${computerScore}`);
    }

    //Play 5 rounds assuming the user always enters a valid input
    //for (let i = 1; i <= 5; i++) {
      //  playRound(getHumanChoice(), getComputerChoice());
    //}

    //Declare the winner
    console.log(`Final Score (after 5 rounds) - You: ${humanScore} | Computer: ${computerScore}`);
    if(humanScore === computerScore){
        console.log("It's a tie!");
    }

    else if(humanScore > computerScore){
        console.log("You Won!");
    }

    else{
        console.log("You lost!");
    }
}

playGame();

const rock = document.querySelector(".Rock");
rock.addEventListener("click", () => playRound("rock", getComputerChoice()));

const paper = document.querySelector(".Paper");
paper.addEventListener("click", () => playRound("paper", getComputerChoice()));

const scissors = document.querySelector(".Scissors");
scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()));