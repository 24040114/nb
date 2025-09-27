function Cuadrado() {
    // Tomamos el valor del input
    var numero = document.getElementById("numero").value;

    // Revisamos si está vacío
    if (numero == "") {
        alert("Por favor ingresa un número");
        return;
    }

    // Calculamos el cuadrado
    var resultado = numero * numero;

    // Mostramos el resultado en el input
    document.getElementById("resultado").value = resultado;
}
