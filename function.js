let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

let count = 0
let guestCount = 0
function addOne() {
    count ++
    homeEl.textContent = count
    
}
function addTwo() {
    count += 2
    homeEl.textContent = count
}
function addThree() {
    count += 3
    homeEl.textContent = count
}
function addOneG() {
    guestCount ++
    guestEl.textContent = guestCount
}
function addTwoG() {
    guestCount += 2
    guestEl.textContent = guestCount
}
function addThreeG() {
    guestCount += 3
    guestEl.textContent = guestCount
}

function reset() {
    count = 0
    guestCount = 0
    homeEl.textContent = count
    guestEl.textContent = guestCount
}