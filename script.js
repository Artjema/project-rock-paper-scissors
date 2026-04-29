console.log("test")

//let humanCount = 0;
//let computerCount = 0;

function getComputerChoice(){
    function getRandomNumber(max){
        return Math.floor(Math.random() * max);
        }

    let i = getRandomNumber(3)
    console.log(i);
    if (i === 0) {console.log("rock")}
    else if (i === 1) {console.log("paper");}
    else {console.log("scissors");}
        }
    
getComputerChoice()

function getHumanChoice(){
    return prompt("Please enter 'rock', 'paper' or 'scissors':").toLowerCase(); 
    }

function playRound(humanChoice, computerChoice) {
  // your code here!

    if (humanChoice != computerChoice) {
            if (humanChoice === "rock" && computerChoice === 'paper'
                || humanChoice === "scissors" && computerChoice === "rock"
                || humanChoice === "paper" && computerChoice === " scissors"
            ){
            console.log("Computer wins!")
            }
            else (console.log("User wins!"))
            }
    else (console.log("It's a tie!"))
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);



   // let choice = ["rock", "paper", "scissors"];*/