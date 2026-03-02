const texto = document.getElementById("texto")
const botao = document.getElementById("botao")
const codigo = document.getElementById("cupom").value.trim().toUpperCase();
const senha = "SENAI3819"


botao.addEventListener("click",()=>{


    if(codigo.value==senha.value){
        texto.textContent="Você ganhou a pampa 1994."
        botao.textContent="Resgatado"
    }else{
      texto.textContent="código invalido."
          botao.textContent="Resgatar brinde"
    }
  
    
});