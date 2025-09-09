let temperaturaDoDia = [18.5, 17.8, 17.0, 18.2, 21.5, 25.3, 38.0, 29.4, 37.1, 23.6, 20.4, 30.0];
let diasFrios = [];
let diasAgradaveis = [];
let diasQuentes = [];

for (let i=0; i<temperaturaDoDia.length; i++) {
    let temperatura = temperaturaDoDia[i];
    if (temperatura>= 30) {
        diasQuentes.push(temperaturaDoDia[i]);
    } else if (temperatura>= 20) {
        diasAgradaveis.push(temperaturaDoDia[i]);
    } else {
        diasFrios.push(temperaturaDoDia[i]);
    }
}

console.log(`Dias frios: ${diasFrios.join(', ')}`);
console.log(`Dias agradáveis: ${diasAgradaveis.join(', ')}`);
console.log(`Dias quentes: ${diasQuentes.join(', ')}`);


