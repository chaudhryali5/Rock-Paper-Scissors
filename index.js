let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

const playGame = (userChoice) => {
    console.log("user choice=", userChoice);
    const genCompchoice = compChoice();
    console.log("comp choice=", genCompchoice);
    if (userChoice == genCompchoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = genCompchoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = genCompchoice === "scissors" ? false : true;
        } else {
            userWin = genCompchoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, genCompchoice);
    }

};
const userPara = document.querySelector("#user");
const compPara = document.querySelector("#comp");
let showWinner = (userWin, userChoice, genCompchoice) => {
    if (userWin) {
        userScore++;
        userPara.innerText = userScore;
        msg.innerText = `You Win😁 ${userChoice} beats ${genCompchoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compPara.innerText = compScore;
        msg.innerText = `You Lose!🥲${genCompchoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const compChoice = () => {
    let options = ["rock", "paper", "scissors"];
    let ranIndex = Math.floor(Math.random() * 3);
    return options[ranIndex];
}

const drawGame = () => {
    console.log("game was draw");
    msg.innerText = "Draw😒";
    msg.style.backgroundColor = "#081b31";
}
const msgPara = document.querySelector("#msg");
const btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
    userPara.innerText = "0";
    compPara.innerText = "0";
    msg.innerText = "Play your Move";
    msg.style.backgroundColor = "#081b31";
})