let message = [
    1, 2, "jakba"
]

for (i = 0; i <= message.length; i++) {
    console.log(message[i] + " ");
    
}

let sentence = ["hello", "my", "name", "is", "Elias"]

let greetingEl = document.getElementById("greeting-el")

for (i = 0; i <= sentence.length; i++) {
    greetingEl.textContent += sentence[i] + " "
}

//OBJECTS 

let Castle = {
    title: "learn CSS Grid for free",
    length: 16,
    creator: "per Harald",
    length: 63,
    level: 2,
    isFree: true,
    tags: ["html", "css"]
}


