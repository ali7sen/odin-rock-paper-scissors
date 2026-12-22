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

// A useful function to capitalize only first letter of a string

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// The logic to play an entire game till either wins at a score of 5

function playGame() {

    // Keep Track of the players' score

    let humanScore = 0;
    let computerScore = 0;

    const round = document.querySelector(".round-results");
    const score = document.querySelector(".updated-score");

    // One Round

    function playRound(humanChoice, computerChoice) {

        humanChoice = humanChoice.toLowerCase().trim();
        if (humanChoice === computerChoice) {
            round.textContent = `It's a draw! You both chose ${humanChoice}.`;
        }

        else if ((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")) {
            round.textContent = `You win! ${capitalizeFirstLetter(humanChoice)} beats ${capitalizeFirstLetter(computerChoice)}.`;
            humanScore++;
        }

        else {
            round.textContent = `You lose! ${capitalizeFirstLetter(computerChoice)} beats ${capitalizeFirstLetter(humanChoice)}.`;
            computerScore++;
        }
        score.textContent = `Score - You: ${humanScore} | Computer: ${computerScore}`;

        //Declare the winner

        if(humanScore === 5 ||  computerScore === 5) {
            if(humanScore === 5)round.textContent = "You Won!";
            else round.textContent = "You Lose!";
            score.textContent = `Final Score - You: ${humanScore} | Computer: ${computerScore}`;
            rock.disabled = true;
            paper.disabled = true;
            scissors.disabled = true;
        }
        
    }


    const rock = document.querySelector(".Rock");
    rock.addEventListener("click", () => playRound("rock", getComputerChoice()));
    
    const paper = document.querySelector(".Paper");
    paper.addEventListener("click", () => playRound("paper", getComputerChoice()));
    
    const scissors = document.querySelector(".Scissors");
    scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()));
    

}

playGame();