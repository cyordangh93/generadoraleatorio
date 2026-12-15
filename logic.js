function generarNumeros() {

    let numeros = [];

    // Generar los 6 números diferentes
    while (numeros.length < 6) {

        let numero = Math.floor(Math.random() * 49) + 1;

        if (!numeros.includes(numero)) {
            numeros.push(numero);
        }
    }

    // Mostrar los números en pantalla
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "";

    numeros.forEach(numero => {

        let elemento = document.createElement("div");

        elemento.className = "numero";
        elemento.textContent = String(numero).padStart(2, '0');

        resultado.appendChild(elemento);
    });
}