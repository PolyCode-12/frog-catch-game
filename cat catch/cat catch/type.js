let game_zone = document.querySelector('.game-zone');
let start = document.querySelector('.btn-start')
let score = document.querySelector('.score')
let result = document.querySelector("#result")
let count = 0 ; 
start.addEventListener("click",()=>{
count ++
if(count===1){
      

         setInterval (() => {
             const para = document.createElement("img")
         para.src = "./jpg/cute-cheerful-green-frog-cartoon-character-free-png.png"

let num = Math.floor(Math.random() * 48);
         game_zone.children[num].appendChild(para)
         setTimeout(() => {
          game_zone.children[num].children[0].remove()
         }, 1000)
         }, 1000)


}



})

let repeater = 0
game_zone.addEventListener("click", (e)=>{



if(e.target.tagName==="IMG"){
console.log(e.target);
    repeater=repeater+100
score.textContent=repeater
console.log(e.target);
e.target.parentNode.children[0].remove()

}



    
})