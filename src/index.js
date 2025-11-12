import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { 
    validarExpresion,
    generarTriplos,
    generarCuadruplos,
    resolver,
    addHistory,
    clearHistory,
    getHistory
} from "./logica.js";

function mostrarHistoria() {
    const hist = getHistory();
    const div = document.getElementById("history");
    if (!hist.length) {
        div.innerHTML = "<em>Sin historial</em>";
        return;
    }
    div.innerHTML = hist
        .map(h => `<div class="hist-item"><strong>${h.expr}</strong> → ${h.result}</div>`)
        .join("");
}

document.getElementById("calculate").addEventListener("click", () => {
    const expr = document.getElementById("expression").value.trim();

    if (!validarExpresion(expr)) {
        alert("Expresión inválida. Solo números y + - * / ()");
        return;
    }

    const mode = document.querySelector('input[name="mode"]:checked').value;

    let triples = generarTriplos(expr);
    let cuadruplos = generarCuadruplos(triples);
    let result = resolver(expr);

    let output = "";
    if (mode === "triple") {
        output += "📌 **Triplos**\n" + triples.join("\n");
    } else if (mode === "cuadruple") {
        output += "📌 **Cuádruplos**\n" + cuadruplos.join("\n");
    } else {
        output += "📌 **Triplos**\n" + triples.join("\n") + "\n\n";
        output += "📌 **Cuádruplos**\n" + cuadruplos.join("\n");
    }

    addHistory({ expr, result });
    mostrarHistoria();

    document.getElementById("procedure").classList.remove("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("procedure").textContent = output;
    document.getElementById("result").textContent = `Resultado: ${result}`;
});

document.getElementById("clear-history").addEventListener("click", () => {
    clearHistory();
    mostrarHistoria();
});

mostrarHistoria();
