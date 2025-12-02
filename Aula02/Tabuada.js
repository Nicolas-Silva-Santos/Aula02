function tabuada(n) {
    var denominador = 1;
    var resultado = n * denominador;
    console.log("Tabuada do " + n)
    for(denominador; denominador <= 10; denominador++) {
    console.log(n + " x " + denominador + " = " + resultado)
    }
}

tabuada(5)