console.log("test")

let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    function getRandomNumber(max){
        return Math.floor(Math.random() * max);
        }

    let i = getRandomNumber(3)
    console.log(i);
    if (i === 0) {return "rock"; console.log("rock")}
    else if (i === 1) {return "paper"; console.log("paper");}
    else {return "scissors"; console.log("scissors");}
        }

function getHumanChoice(){
    return prompt("Please enter 'rock', 'paper' or 'scissors':").toLowerCase(); 
    }

function playRound(humanChoice, computerChoice) {
  // your code here!

    if (humanChoice != computerChoice) {
            if ((humanChoice === "rock" && computerChoice === 'paper')
                || (humanChoice === "scissors" && computerChoice === "rock")
                || (humanChoice === "paper" && computerChoice === " scissors")){
                console.log("Computer wins!");
                computerScore++; //NIET 'let computerScore = computerScore + 1', want dan declareer je een lokale variabele en daarmee overschrijf je nooit de globaal geinitialiseerde waarden. 
                }
            else {console.log("User wins!");
                humanScore++;
                }
    }
    else (console.log("It's a tie!"))
}


function playGame(){   
    for (let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice(); // binnen playGame, omdat anders het spel niet vijf keer gespeeld wordt.
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(humanSelection, computerSelection);   
        console.log(`Score: ${humanScore}, ${computerScore}`)
    }
}

playGame()


   // let choice = ["rock", "paper", "scissors"];*/