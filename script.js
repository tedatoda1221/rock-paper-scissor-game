function getComputerChoice(){
    // Write the code so that getComputerChoice will randomly return one of the following string values: “rock”, “paper” or “scissors”.
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random()*choices.length);
    return choices[randomIndex];
}
function getHumanChoice(){
    // Write the code so that getHumanChoice will prompt the user to input either “rock”, “paper” or “scissors”.
    return prompt("please enter your choice: ").toLowerCase();
    
}
//console.log(getComputerChoice());
console.log(getHumanChoice());
// Create two new variables named humanScore and computerScore in the global scope.
// const  humanScore = 0;
// const  computerScore = 0;
function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        return "it's a tie!";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors"){
        return "you win! rock bears scissors";
        humanScore++;
    }
    else if (humanChoice === "paper" && computerChoice === "rock"){
        return "you win! paper beats rock";
        humanScore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "paper"){
        return "you win! scissors beats paper";
        humanScore++;
    }
    else {
        return "you lose!";
        computerScore++;
    }
}
// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();
// console.log(playRound(humanSelection, computerSelection));

function playGame(){
    // Write the code for the playGame function
    let humanScore = 0;
    let computerScore = 0;
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        const result = playRound(humanSelection, computerSelection);
        console.log(result);
    }
console.log("Human Score:", humanScore);
console.log("Computer Score:", computerScore);
}
console.log(playGame());
