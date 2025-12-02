function soma(a, b) {
    return a + b
}

function subtracao(a, b) {
    return a - b
}

function multipliacao(a, b) {
    return a * b
}
function divisao(a, b) {
    if (b === 0) {
        console.log("Erro: divisão por zero");
        return; 
    }
    return a / b;
}

console.log("Soma: " + soma(5, 5));
console.log("Subtracao: " + subtracao(4,2));
console.log("Multipliacao: " + multipliacao(5,5));
console.log("Divisao: " + divisao(5,0));