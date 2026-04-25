function parOuImpar(numero) {
    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar";
    }
}

// método para exibir o resultado
function mostrarResultado() {
    let numero = 7; // você pode trocar o número
    let resultado = parOuImpar(numero);
    alert("O número " + numero + " é " + resultado);
}

// chamando o método
mostrarResultado();