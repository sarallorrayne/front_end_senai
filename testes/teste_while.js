const prompt = require('prompt-sync')();

let numeroSecreto = 7;

console.log(`Descubra o número secreto: `);
let palpite;

while (palpite !== numeroSecreto) {
    palpite = parseInt(prompt((`Dê o seu palpite!: `)));
    if (palpite < numeroSecreto) {
        console.log(`O número secreto é maior que ${palpite}!`);
    } else if (palpite > numeroSecreto) {
        console.log(`O número secreto é menor que ${palpite}!`);
    } else {
        console.log(`Acertou!`);
        break;
    }
}