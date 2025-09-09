let num1 = 10;
let num2 = 0;
let operacao = "/";



if (operacao === "+") {
    console.log(`${num1} + ${num2} = ${num1 + num2}`);
} else if (operacao === "-") {
    console.log(`${num1} - ${num2} = ${num1 - num2}`);
} else if (operacao === "*") {
    console.log(`${num1} * ${num2} = ${num1 * num2}`);
}  else if (operacao === "/") {
    if (num2 === 0) {
    console.log(`Não é possível dividir ${num1} por 0.`);
} else {
    console.log(`${num1} / ${num2} = ${num1 / num2}`);
    }
} else {
    console.log(`Operação inválida.`);
}