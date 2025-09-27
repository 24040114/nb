// Actualizar horas normales y extras automáticamente
function actualizarHoras() {
    var horas = parseFloat(document.getElementById("horas").value) || 0;
    var normales = horas;
    var extras = 0;

    if(horas > 40){
        normales = 40;
        extras = horas - 40;
    }

    document.getElementById("horasNormales").value = normales;
    document.getElementById("horasExtras").value = extras;
}

// Calcular subtotal, ISPT y monto a pagar
function calcular() {
    actualizarHoras();

    var normales = parseFloat(document.getElementById("horasNormales").value) || 0;
    var extras = parseFloat(document.getElementById("horasExtras").value) || 0;
    var costo = parseFloat(document.getElementById("costo").value) || 0;

    var subtotal = (normales * costo) + (extras * costo * 2);
    var ispt = subtotal * 0.10;
    var monto = subtotal - ispt;

    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("ispt").value = ispt.toFixed(2);
    document.getElementById("monto").value = monto.toFixed(2);
}

// Limpiar todos los campos
function limpiar() {
    var inputs = document.querySelectorAll("input");
    for(var i=0; i<inputs.length; i++){
        inputs[i].value = "";
    }
}

// Detectar cambios en horas trabajadas
var inputHoras = document.getElementById("horas");
inputHoras.addEventListener("input", actualizarHoras);
