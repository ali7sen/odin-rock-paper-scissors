// Create getComputerChoice

function getComputerChoice(){
    const randomLabel = Math.floor(Math.random() * 3);
    let compChoice = " ";
    if(randomLabel == 0){
        compChoice = "rock";
    } 

    else if(randomLabel == 1){
        compChoice = "paper";
    }

    else {
        compChoice = "scissors";
    }

    return compChoice;
}

// Test getComputerChoice in Console

console.log(getComputerChoice());

// Create getHumanChoice

function getHumanChoice(){
    let userChoice = prompt("Choose rock, paper, or scissors: ");
    let cleanUserChoice = userChoice.toLowerCase().trim()
    return userChoice;
}

// Test getHumanChoice in Console

console.log(getHumanChoice());

