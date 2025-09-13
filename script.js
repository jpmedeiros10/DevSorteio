
const botao = document.querySelector("button")


function sortear() {
    const NumeroEntrada = Math.ceil(document.querySelector("#De").value) //math.ceil arredonda para cima
    const NumeroSaida = Math.floor(document.querySelector("#ate").value) //math.floor arredonda para baixo

    //randon é usado para sortear um numero entre 0 e 1 
    //padrão para fazer um sorteio resultando umnúmero inteior entre dois valores
    const result = Math.floor(Math.random() * (NumeroEntrada - NumeroSaida + 1)) + NumeroSaida;
    
    //alterando o paragrafo para o valor da função
    //No caso ele encontra o <p>, usa o "innerHTML" = a variavel que foi armazenado o randon
    document.getElementById("paragrafo").innerHTML = (result)
}

//Poderia no HTML acrescentar no <button> o (onclick = "sortear()") que seria a mesma coisa
botao.addEventListener("click", sortear)
