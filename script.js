console.log("test")

let humanScore = 0; //buiten scope, zodat de teller niet elke ronde opnieuw bij 0 begint.
let computerScore = 0;//niet weglaten, want het is voor de teller nodig om computerScore te definen. Anders weet de teller niet waar te beginnen.

function getComputerChoice(){
    function getRandomNumber(max){
        return Math.floor(Math.random() * max);
        }
//math.random werkt alleen met getallen. daarom eerst een functie voor het produceren van random getallen
//Had ook als variabele direct in getComputerChoice kunnen staan: ' const r = Math.floor(Math.random() * 3);' 
//Daarna functie eenmalig aanroepen en een variabele geven omdat je slechts 1 getal wil koppelen aan een woord, niet elke if-loop opnieuw en onnodig random uitvoeren.
    let i = getRandomNumber(3)
    console.log(i);
    if (i === 0) {console.log("rock"); return "rock"}
    else if (i === 1) {console.log("paper"); return "paper";}
    else {console.log("scissors");return "scissors";}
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
        //bijv. humanSelection is vanaf nu rock, niet getHumanChoice() meer. Daarom moet deze in de playGameloop, zodat de functie steeds opniew wordt gegeven aand de var.
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(humanSelection, computerSelection);   
        console.log(`Score: ${humanScore}, ${computerScore}`)
    }
}

playGame() //niet vergeten de functie aan te roepen ;-)

// take-away's: niet 'return' vergeten!
//Eerste gedacht was een lijst maken: let choice = ["rock", "paper", "scissors"];
// Maar dat was expliciet niet de opdracht.