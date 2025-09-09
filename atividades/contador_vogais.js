const prompt = require('prompt-sync')();

let texto = prompt('Digite uma frase: ').toLowerCase();
let contadorVogais = 0;

for (let i = 0; i < texto.length; i++) {
    let caractere = texto[i];
    if (caractere === 'a' || 
        caractere === 'e' || 
        caractere === 'i' || 
        caractere === 'o' || 
        caractere === 'u') {
        contadorVogais++;
    }
}

console.log(`O texto possui ${contadorVogais} vogais.`);


 