function verificarStatus(idade) {
    if(idade < 12) {
        console.log("Criança")
    } else if (idade > 12 && idade < 18) {
        console.log("Adolescente")
    } else if (idade >= 18) {
        console.log("Adulto")
    }
}

var idade = 17;
verificarStatus(idade);