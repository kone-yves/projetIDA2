let rouge = document.querySelector('#rouge')
let bleu = document.querySelector('#bleu')
let vert = document.querySelector('#vert')
let body = document.querySelector('body')

rouge.addEventListener("click",()=>{
    body.style.backgroundColor="red"
})
bleu.addEventListener("click",()=>{
    body.style.backgroundColor="blue"
})
vert.addEventListener("click",()=>{
    body.style.backgroundColor="green"
})