'use strict';

const player0 = document.querySelector('.player--0')
const player1 = document.querySelector('.player--1')
const score0 = document.querySelector('#score--0')
const score1 = document.querySelector('#score--1')
const diceimg = document.querySelector('.dice')
const btnNew = document.querySelector('.btn--new')
const btnRoll = document.querySelector('.btn--roll')
const btnHold = document.querySelector('.btn--hold')
diceimg.classList.add('hidden')
let turn = 0;
const current = document.querySelector(`#current--${turn}`)
const score = document.querySelector(`#score--${turn}`)
let currentNumber = 0;
let scoreNumber = 0;
const rollsound = new Audio("rpg-dice-rolling-95182.mp3")
const switchsound = new Audio("niff01.mp3")
const winnersound = new Audio("vitorysound.mp3")

btnRoll.addEventListener('click', function () {
    rollsound.currentTime = 0;
    rollsound.play()
    diceimg.classList.remove('hidden');
    const current = document.querySelector(`#current--${turn}`)
    const score = document.querySelector(`#score--${turn}`);


    const r = Math.random()
    console.log(r);

    if (r < 0.20) {
        switchTurn()
    } else {
        const dice = Math.ceil(Math.random() * 6);
        console.log(dice);
        currentNumber = Number(current.textContent);
        current.textContent = currentNumber + dice;
        diceimg.src = `dice-${dice}.png`;
    }
})



btnHold.addEventListener('click', function () {
    scoreNumber = Number(document.querySelector(`#score--${turn}`).textContent)
    currentNumber = Number(document.querySelector(`#current--${turn}`).textContent)
    console.log(currentNumber);
    scoreNumber += currentNumber;
    document.querySelector(`#score--${turn}`).textContent = scoreNumber;
    switchTurn()
})

btnNew.addEventListener('click', function () {
location.reload();

})

function switchTurn() {
    document.querySelector(`#current--${turn}`).textContent = 0
    if (document.querySelector(`#score--${turn}`).textContent >= 100) {
        document.querySelector('.player--active').classList.add('player--winner');

        confetti({
            particleCount: 200, spread: 100, origin: { y: 0.6 },
        });
        winnersound.play()

    } else {
        if (!turn) {
            turn = 1;
            player0.classList.remove('player--active')
            player1.classList.add('player--active')
            switchsound.play()
        } else {
            turn = 0;
            player0.classList.add('player--active')
            player1.classList.remove('player--active')
            switchsound.play()
        }
    }
    return
}
console.log(turn);
