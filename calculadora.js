let textBox= document.querySelector("input")
let primeiro_Numero= document.querySelector("p")
let sinal= document.querySelector("span")


function enterNumber(valor){
        
    if(textBox.value == '0'){
            textBox.value=''
        }
    textBox.value += valor;

}


function operacao(acao){
    if(primeiro_Numero.innerText != '' && textBox.value!=''){
        igual()
    }
    if(acao=='soma'){
         sinal.innerText='+'
        }

    if(acao=='sub'){
         sinal.innerText='-'
        }

    if(acao=='mult'){
         sinal.innerText='x'
        }

    if(acao=='div'){
         sinal.innerText='/'
        }
   
   
   
   

    primeiro_Numero.innerText = textBox.value
    textBox.value=''

}
function igual() {
    if (sinal.innerText=='+') {
       textBox.value = parseFloat(primeiro_Numero.innerText) + parseFloat(textBox.value)
    }
     if (sinal.innerText=='-') {
       textBox.value = parseFloat(primeiro_Numero.innerText) - parseFloat(textBox.value)
    }
     if (sinal.innerText=='x') {
       textBox.value = parseFloat(primeiro_Numero.innerText) * parseFloat(textBox.value)
    }
     if (sinal.innerText=='/') {
       textBox.value = parseFloat(primeiro_Numero.innerText) / parseFloat(textBox.value)
    }
    primeiro_Numero.innerText=''
    sinal.innerText=''

}








/*



let textBox= document.querySelector("input")
let p_Numero= document.querySelector("p")
let sinalOP= document.querySelector("span")


function enterNumber(valor) {
    if(textBox.value == 0) textBox.value=''

    textBox.value=textBox.value+valor
    
}

function operacao(acao){
    if(acao=='soma') sinalOP.innerText='+'
    if(acao=='sub') sinalOP.innerText='+'
    if(acao=='mult') sinalOP.innerText='+'
    if(acao=='div') sinalOP.innerText='+'
    

    p_Numero.innerText = textBox.value
    textBox.value=''

}
function igual() {
    if(sinalOP.innerText=='+') textBox.value = parseFloat(p_Numero.innerText) + parseFloat(textBox.value)
    if(sinalOP.innerText=='-') textBox.value = parseFloat(p_Numero.innerText) - parseFloat(textBox.value)
    if(sinalOP.innerText=='*') textBox.value = parseFloat(p_Numero.innerText) * parseFloat(textBox.value)
    if(sinalOP.innerText=='/') textBox.value = parseFloat(p_Numero.innerText) / parseFloat(textBox.value)
    
sinalOP.innerText='';
p_Numero.innerText='';
}

function del(){
  
    textBox.value=textBox.value.slice(0,-1)
}
function MoM() {
    textBox.value=parseFloat(textBox.value) * -1
}
function CE() {
    textBox.value=''
    
}
function C() {
    textBox.value=''
    sinalOP.innerText=''
    p_Numero.innerText=''  
}*/