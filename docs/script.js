let poster = document.querySelector("img")
let player = document.getElementById("player")

poster.onclick = function(){
    player.src = "https://www.w3schools.com/html/mov_bbb.mp4"  // demo video
    player.style.display = "block"
    player.play()
}

