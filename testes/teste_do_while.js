const prompt = require('prompt-sync')();

let senhaCorreta = "12345";
let senhaDigitada

do {
    senhaDigitada = prompt(`Digite sua senha: `);
    if (senhaCorreta !== senhaDigitada) {
        console.log(`Senha incorreta.`);
    } else {
        console.log(`Senha correta.`)
    }
} while (senhaCorreta !== senhaDigitada)