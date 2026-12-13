// Create getComputerChoice

function getComputerChoice(){
    const randomLabel = Math.floor(Math.random() * 3);
    let compChoice;
    if(randomLabel === 0){
        compChoice = "rock";
    } 

    else if(randomLabel === 1){
        compChoice = "paper";
    }

    else {
        compChoice = "scissors";
    }

    return compChoice;
}

// Test getComputerChoice in Console (a temporary call for testing)

//console.log(getComputerChoice());

// Create getHumanChoice

function getHumanChoice(){
    const userChoice = prompt("Choose rock, paper, or scissors: ");
    return userChoice;
}

// Test getHumanChoice in Console

//console.log(getHumanChoice());

// Keep Track of the players' score

let humanScore = 0;
let computerScore = 0;

// One Round

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase().trim();
    if(humanChoice === computerChoice){
        console.log(`It's a draw! You both chose ${humanChoice}.`);
    }

    else if((humanChoice === "rock" && computerChoice === "scissors")  ||
    (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")){
        console.log(`You win! ${capitalizeFirstLetter(humanChoice)} beats ${capitalizeFirstLetter(computerChoice)}.`);
        humanScore++;
    }

    else{
        console.log(`You lose! ${capitalizeFirstLetter(computerChoice)} beats ${capitalizeFirstLetter(humanChoice)}.`);
        computerScore++;
    }
    console.log(`Score - You: ${humanScore} | Computer: ${computerScore}`);
}

// A useful function to capitalize only first letter of a string

function capitalizeFirstLetter(string){
    return string.charAt(0).toUpperCase() + string.slice(1);
}

//Test one round
playRound(getHumanChoice(), getComputerChoice());