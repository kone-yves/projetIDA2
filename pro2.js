let zero = document.querySelector('h1')
let increase = document.querySelector('#increase')
let reset = document.querySelector('#reset')
let decrease = document.querySelector('#decrease')
console.log(reset)
let count = 0
increase.addEventListener("click",()=>{
    count++
    zero.textContent= count
})
reset.addEventListener("click",()=>{
    count = 0
    zero.textContent= count
})
decrease.addEventListener("click",()=>{
    if(count>0){
        count--
    }
    zero.textContent= count
})