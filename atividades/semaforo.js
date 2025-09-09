const prompt = require('prompt-sync')();

let corSemaforo = prompt("Indique a cor do semáforo ([1] verde | [2] amarelo | [3] vermelho): ");

if (corSemaforo === "1") {
    console.log(`Siga em frente!`);
} else if (corSemaforo === "2") {
    console.log(`Atenção! Prepare-se para parar.`);
} else if (corSemaforo === "3") {
    console.log(`Pare!`);
} else {
    console.log(`Cor inválida.`);
}