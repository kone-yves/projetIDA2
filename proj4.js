let input1 = document.getElementById('email')
let input2 = document.getElementById('password')
let affichage1 = document.getElementById('aff1')
let affichage2 = document.getElementById('aff2')
let validation = document.getElementById('btnValidation')
let email ='koneyves@gmail.com'
let password ='kone0564'

function action(){
    if(input1.value === email  ){
        affichage1.style.color='blue'
    }else{
         affichage1.style.color='red'
    }
    if(input2.value === password){
         affichage2.style.color='blue'
    }else{
        affichage2.style.color='red'
    }
}
validation.addEventListener("click",()=>{
 action()
})
