const prompt = require('prompt-sync')();

let nota1 = parseFloat(prompt(`Informe a primeira nota: `));
let nota2 = parseFloat(prompt(`Informe a segunda nota: `));
let nota3 = parseFloat(prompt(`Informe a terceira nota: `));
let media = (nota1 + nota2 + nota3) / 3;

console.log(`Média do aluno: ${media.toFixed(2)}`);

if (media >= 70) {
    console.log(`Aluno aprovado!`);
} else if (media >= 50 && media < 70) {
    console.log(`Aluno de recuperação.`);
} else {
    console.log(`Aluno reprovado.`);
}


