let score = 0
let box = document.getElementById("box")
let gameArea = document.getElementById("gameArea")

function moveBox(){

let x = Math.random() * 450
let y = Math.random() * 350

box.style.left = x + "px"
box.style.top = y + "px"

}

box.onclick = function(){

score++
document.getElementById("score").innerText = score

moveBox()

}

moveBox()
