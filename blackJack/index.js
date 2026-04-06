let player = {
    name: "Elias",
    chips: 145
}

let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let cardEl = document.querySelector("#card-el")
let playerEL = document.getElementById("player-el")

playerEL.textContent = player.name + ": $" + player.chips 

function getRandomCard() {
    let randomNum = Math.floor(Math.random()* 13) + 1
    if (randomNum === 1) {
       return  randomNum = 11
    }else if (randomNum > 10) {
        return randomNum = 10
    } else {
        return randomNum
    }
}

function startGame() {
    isAlive = true
    let firstCard = getRandomCard()
        let secondCard = getRandomCard()
        cards.push(firstCard)
        cards.push(secondCard)
        sum = firstCard + secondCard
    
    renderGame()
}

function renderGame() {
    cardEl.textContent = "Cards: "
    for (i = 0; i < cards.length; i++) {
        cardEl.textContent += cards[i] + " "
    }

    sumEl.textContent = "Sum: " + sum

    if (sum <= 21) {
    message = "Do you want to draw a new card"
    
    } else if (sum === 21) {
        message = "Whooo! you got BlackJack!"
        hasBlackJack = true
        
    }else {
        message = "you're out of game !"
        isAlive = false
    }
    messageEl.textContent = message

}

function newCard() {
    let newSum = getRandomCard()
    if (hasBlackJack === false && isAlive === true){
        sum += newSum
        cards.push(newSum)
    }
    
    
    renderGame()
}


