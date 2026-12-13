function getComputerChoice(){
    const random_label = Math.floor(Math.random() * 3);
    const comp_choice = None;
    if(random_label == 0){
        comp_choice = "rock";
    } 

    else if(random_label == 1){
        comp_choice = "paper";
    }

    else {
        comp_choice = "scissors";
    }

    return comp_choice;
}

//Test getComputerChoice in Console
console.log(getComputerChoice());
