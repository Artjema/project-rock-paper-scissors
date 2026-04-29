console.log("test")

function getComputerChoice(max){
   return Math.floor(Math.random() * max);
}

let i = getComputerChoice(3)
console.log(i);

if (i === 0) {
    computerChoice = "rock";
    console.log(computerChoice); 
   }

else if (i === 1) {
    computerChoice = "paper";
    console.log(computerChoice); 
    }

else {
    computerChoice = "scissors";
    console.log(computerChoice); 
    }

//function getHumanChoice(){
    let humanChoice = prompt("Please enter 'rock', 'paper' or 'scissors':");  
        console.log(humanChoice)
//}
   
//getHumanChoice()

if (humanChoice != computerChoice) {
    if (humanChoice === "rock"){
        switch (computerChoice){
            case "paper":
                console.log("Computer wins!")
            break
            case "scissors":
                console.log("Uses wins!")
            break
        }
    }
    if (humanChoice === "paper"){
        switch (computerChoice){
            case "scissors":
                console.log("Computer wins!")
            break;
            case "rock":
                console.log("Uses wins!")
            break;
        }   
    }
    if (humanChoice === "scissors"){
        switch (computerChoice){
                case "rock":
                    console.log("Computer wins!")
                break;
                case "paper":
                    console.log("Uses wins!")
                break;
        }
    }
}

else {
    console.log("It's a tie!")
}
   // let choice = ["rock", "paper", "scissors"];