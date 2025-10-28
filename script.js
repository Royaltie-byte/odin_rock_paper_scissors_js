//Function to get the computer choice using math.random method.

function getComputerChoice(){
    let randomNum = Math.random();
    if(randomNum < 0.34){
        return "rock";
    }else if(randomNum <0.67){
        return "paper";
    }else{
        return "scissors";
    }
}

//Importing prompt-sync so as to enable us to use the function prompt outside thebrowse
let prompt = require("prompt-sync")();

//Function to get the human choice


function getHumanChoice(){

    let answer = prompt("Enter your choice ( rock , paper or scissors ) :");
    return answer;

}




//Function for the whole game ( 5 rounds).

function playGame(){
    let humanScore = 0;
    let computerScore =0;


    //Function to play one round

    function playRound(humanChoice , computerChoice){
        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();

        if(humanChoice === computerChoice){
            return `It's a tie! You both choose ${humanChoice}`;
        }else if(humanChoice === "rock" && computerChoice === "scissors"||
                humanChoice === "paper" && computerChoice === "rock"||
                humanChoice === "scissors" && computerChoice === "paper"
        ){
            humanScore ++;
            return `You win!! ${humanChoice} beats ${computerChoice}`;
        }else{
            computerScore ++;
            return `You lose! ${humanChoice} is beaten by ${computerChoice}`;
        }
    }

    for(let i=1 ; i<=5;i++){
        console.log(`\nRound  ${i}`);

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        let result = playRound(humanSelection, computerSelection);
        console.log(result);
        console.log(`Your score : ${humanScore} , computer's score : ${computerScore}`);

    }

    //After the game (results)
    console.log("\nFinal Results.");

    if(humanScore>computerScore){
        console.log(`You win the game!! with ${humanScore} points`) ;
    }else if(humanScore<computerScore){
        console.log(`Computer wins!! with ${computerScore} points`) ;
    }else{
        console.log(`its a tie!! You both had ${humanScore} points`) ;
    }
  
    
}

playGame();


//The above code works wonderfully!.


