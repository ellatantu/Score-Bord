let fighters = ["🐂","🐖","🦙","🐘","🐪","🐁","🐊","🦎","🐿️","🐍","🐬","🦖","🦢","🪸","🦆","🐓","🦊","🦁",]

let stageEl = document.getElementById("stage")
let fightBtn = document.getElementById("fight-btn")

fightBtn.addEventListener("click", function(){
    let getRandom = Math.floor(Math.random() * fighters.length)
    let getRandom2 = Math.floor(Math.random() * fighters.length)
    stageEl.textContent = fighters[getRandom] + " VS " + fighters[getRandom2]
})

let fruit = ["🍎","🍊","🍎","🍎","🍊"]

let appleShelf = document.getElementById("apple-shelf")
let orangeShelf = document.getElementById("orange-shelf")

function sortFruit() {
    for (i = 0; i < fruit.length; i++){
        if (fruit[i] === "🍎") {
            appleShelf.textContent += "🍎"
        } else {
            orangeShelf.textContent += "🍊"
        }
    }
}
sortFruit()