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

    round.style.cssText = "color: #F8FAFC; text-align:center; font-weight:600; font-size: 32px";
    score.style.cssText = "color: #38BDF8; text-align:center; font-weight: 700; font-size: 28px";

    const win = document.createElement("span");
    win.style.color = "green";
    win.textContent = "win";
    const lose = document.createElement("span");
    lose.style.color = "red";
    lose.textContent = "lose";
    const draw = document.createElement("span");
    draw.style.color = "yellow";
    draw.textContent = "draw";

    // One Round

    function playRound(humanChoice, computerChoice) {

        if (humanChoice === computerChoice) {
            round.replaceChildren("It's a ", draw, `! You both chose ${humanChoice}.`);
        }

        else if ((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")) {
            round.replaceChildren("You ", win, `! ${capitalizeFirstLetter(humanChoice)} beats ${capitalizeFirstLetter(computerChoice)}.`);
            humanScore++;
        }

        else {
            round.replaceChildren("You ", lose, `! ${capitalizeFirstLetter(computerChoice)} beats ${capitalizeFirstLetter(humanChoice)}.`);
            computerScore++;
        }
        score.textContent = `Score - You: ${humanScore} | Computer: ${computerScore}`;

        //Declare the winner

        if (humanScore === 5 || computerScore === 5) {
            if (humanScore === 5) { round.replaceChildren("You ", win, "!") }
            else { round.replaceChildren("You ", lose, "!") };
            score.textContent = `Final Score - You: ${humanScore} | Computer: ${computerScore}`;
            rock.disabled = true;
            paper.disabled = true;
            scissors.disabled = true;
            again.hidden = false;
        }

    }

    const again = document.querySelector(".play-again");
    again.hidden = true;

    again.addEventListener("click", function () {
        humanScore = 0;
        computerScore = 0;
        rock.disabled = false;
        paper.disabled = false;
        scissors.disabled = false;
        round.replaceChildren();
        score.replaceChildren();
        again.hidden = true;
    })

    const rock = document.querySelector(".Rock");
    rock.addEventListener("click", () => playRound("rock", getComputerChoice()));

    const paper = document.querySelector(".Paper");
    paper.addEventListener("click", () => playRound("paper", getComputerChoice()));

    const scissors = document.querySelector(".Scissors");
    scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()));



}

playGame();