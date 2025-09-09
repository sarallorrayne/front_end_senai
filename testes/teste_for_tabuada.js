const prompt = require('prompt-sync')();

let numeroTabuada = prompt('Informe a tabuada desejada: ');

console.log(`Tabuada do ${numeroTabuada}:`);

for (i=0; i<=10; i++) {
    console.log(`${numeroTabuada} x ${i.toString().padEnd(2)} = ${(numeroTabuada * i)}`);
}