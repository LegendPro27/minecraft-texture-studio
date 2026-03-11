const canvas = document.getElementById("editorCanvas")

const ctx = canvas.getContext("2d")

let drawing = false

canvas.addEventListener("mousedown",()=>drawing=true)

canvas.addEventListener("mouseup",()=>drawing=false)

canvas.addEventListener("mousemove",draw)

function draw(e){

if(!drawing) return

ctx.fillStyle = currentColor

ctx.fillRect(e.offsetX,e.offsetY,4,4)

}