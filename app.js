let userScore = 0;
let botScore = 0;

const choices = document.querySelectorAll(".choice");

const msg= document.querySelector("#msg")

const userScorePara = document.querySelector("#user-score");

const botScorePara = document.querySelector("#bot-score");

const genBotChoice = () => {
    let options = ["rock", "paper", "scissors"]
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
    ;
}


const drawGame = () => {
    console.log("Game Was Draw");
    msg.innerText="Game Was Draw!! Play Again.";
    msg.style.backgroundColor="Yellow";

}

const showWinner = (userWin,userChoice,botChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText =`You Win! Your ${userChoice} Beats ${botChoice}`;
        msg.style.backgroundColor="Green";
    } else {
        botScore++;
         botScorePara.innerText = botScore;
        msg.innerText=`You Lost. ${botChoice} Beats Your ${userChoice}`
        msg.style.backgroundColor="Red";
    }
}
const playGame = (userChoice) => {
    console.log("user choice =", userChoice);

    const botChoice = genBotChoice();
    console.log("Bot choice =", botChoice);

    if (userChoice === botChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = botChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = botChoice === "scissors" ? false : true;
        } else {
            userWin = botChoice === "rock" ? false : true;
        }


        showWinner(userWin,userChoice,botChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})