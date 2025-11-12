
export function validarExpresion(expr) {
    const regex = /^[0-9+\-*/().\s]+$/;
    return regex.test(expr);
}

export function getHistory() {
    return JSON.parse(localStorage.getItem("calcHistory") || "[]");
}

export function addHistory(entry) {
    const history = getHistory();
    history.push(entry);
    localStorage.setItem("calcHistory", JSON.stringify(history));
}

export function clearHistory() {
    localStorage.removeItem("calcHistory");
}

let tempCount = 1;
function newTemp() {
    return `t${tempCount++}`;
}

export function generarTriplos(expr) {
    tempCount = 1;
    const ops = ["*", "/", "+", "-"];
    const triples = [];

    let tokens = expr.replace(/\s+/g, "").split(/([+\-*/()])/).filter(Boolean);

    function procesar(operador) {
        let i = 0;
        while (i < tokens.length) {
            if (tokens[i] === operador) {
                const t = newTemp();
                triples.push(`${t} = ${tokens[i - 1]} ${operador} ${tokens[i + 1]}`);
                tokens.splice(i - 1, 3, t);
            } else {
                i++;
            }
        }
    }

    ops.forEach(op => procesar(op));
    return triples;
}

export function generarCuadruplos(triples) {
    const cuadruplos = [];
    triples.forEach(line => {
        const [, t, a, op, b] = line.match(/(t\d+) = (\S+) ([+\-*/]) (\S+)/);
        cuadruplos.push(`(${op}, ${a}, ${b}, ${t})`);
    });
    return cuadruplos;
}

export function resolver(expr) {
    return Function(`"use strict"; return (${expr})`)();
}
