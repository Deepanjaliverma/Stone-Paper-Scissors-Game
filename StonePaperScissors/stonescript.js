let userScore = 0;
let computerScore = 0;

// to know we click on which choices(rock, scissors, paper) we make different choices
const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");


//  play game for choice for computer game
const genComputerChoice = () =>{
    // rock, paper, scisssors,,, computer choose one of them from these three
    const options = ["rock", "paper","scissor"];
    // we store it in the form of array, because we use a Function in java script called Math.random(), this create a random number from 0 to 1., and it does not work on string, that's why declared it in array so that we access this index.
    // but if we want index from 0 to 2 then we multiply Math.random() * 3 for index 0-2.(multiply with one number more than what index we want)
    // we use Math.floor , this can remove all decimal value
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame = () => {
    console.log("game was draw.");
    msg.innerText = "game draw!";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, computerChoice) => {
  if(userWin){
    userScore++;
    userScorePara.innerText = userScore;
    // console.log("you win");
    msg.innerText = `you win!  your ${userChoice} beats ${computerChoice}`;
    msg.style.backgroundColor = "green";
  }
  else{
    computerScore++;
    computerScorePara.innerText = computerScore;
    // console.log("you lose");
    msg.innerText = `you lose! ${computerChoice} beats  your ${userChoice}` ;
    msg.style.backgroundColor = "red";
  }
};
const playGame = (userChoice) => {
    console.log("user choice=", userChoice);
    // generate computer choice = we use it in modular way , we used it only for one function
    const computerChoice = genComputerChoice();
    console.log("computer choice=", computerChoice);

    // for score updation we use if else function
    if(userChoice === computerChoice){
        // draw game
        drawGame();
    } else{
        let userWin = true;
        if(userChoice === "rock") {
            // scissors, paper
           userWin =  computerChoice === "paper" ? false: true;
        }
        else if(userChoice === "paper"){
            // rock, scissors
          userWin =   computerChoice === "scissors" ? false : true;
        } else {
        //  computer have = rock, paper,, user have == scissors.
        // then if rock and scissors , then computer win that's why user lose, andif computer have paper and user have scissors then user win.
         userWin = computerChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,computerChoice);
    }
};

// on every div we add event listeners, for click event tracking
choices.forEach((choice) =>{
    // console.log(choice);
    choice.addEventListener("click",()=> {
        const userChoice = choice.getAttribute("id");
    //  console.log("choice was clicked", userChoice);
     playGame(userChoice,)
});
});