const result = document.querySelector('.result')
const humanScore = document.querySelector("#human-score")
const machineScore = document.querySelector("#machine-score")

let humanScoreNumber = 0
let machineScoreNumber = 0

const GAME_OPTIONS = {
ROCK: 'rock',
PAPER: 'paper',
SCISSOR:'scissors',

}

const playHuman = (humanChoice) => {
    console.log(humanChoice)

    playTheGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = [GAME_OPTIONS.ROCK, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSOR]
    const randomNumber = Math.floor(Math.random() * 3)
    console.log(randomNumber)

    return choices[randomNumber]
}

const playTheGame = (human, machine) => {
    console.log('humano: ' + human + "maquina: " + machine)

    if (human === machine) {
        result.innerHTML = "It’s a tie!"
    } else if (
        human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.ROCK ||
        human === GAME_OPTIONS.ROCK && machine === GAME_OPTIONS.SCISSOR ||
        human === GAME_OPTIONS.SCISSOR && machine === GAME_OPTIONS.PAPER) {

            humanScoreNumber++
            humanScore.innerHTML = humanScoreNumber
        result.innerHTML = "you win"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "you lose"
    }

}