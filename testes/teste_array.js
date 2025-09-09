/* Exemplos básicos de Arrays */
// Exemplo 1: declarando e iniciando um array vazio
let arrayVazio = [] ;
console.log(arrayVazio);

// Exemplo 2: um array com diferentes tipos
let frutas = ['maçã', 'laranja', 'banana', 'uva']; // tipo string
console.log(frutas);

let idade = [18, 20, 38]; //tipo numeros
console.log(idade);

let arrayMisto = ['Texto', 123, true, null];
console.log(arrayMisto);

// Exemplo 3: acessando array pelo índice
console.log(frutas[0]);
console.log(idade[1]);

// Exemplo 4: modificando um elemento dentro do array
console.log(`Antes da mudança: ${frutas.join(", ")}`);
frutas[1] = 'pêra';
console.log(`Depois da mudança: ${frutas.join(", ")}`);

// Exemplo 5: obtendo o tamanho do array
console.log(`Tamanho do array 'frutas': ${frutas.length}`);

// Exemplo 6: adicionando elementos ao final de um array
frutas.push('morango');
console.log(frutas);

// Exemplo 7: removendo o último elemento de um array
frutas.pop();
console.log(frutas);

// Exemplo 8: adicionando elementos no início de um array
frutas.unshift('abacaxi');
console.log(frutas);

// Exemplo 9: removendo o primeiro elemento de um array
frutas.shift();
console.log(frutas);

// Exemplo 10: iterando sobre um array com um loop tradicional
console.log(`Iterando sobre o array de números(idade):\n${idade}`);

for (let i=0; i<idade.length; i++) {
    console.log(idade[i]);
}

// Exemplo 11: iterando sobre um array com for...of(indexOf - mais moderno e simples)
console.log(`Iterando sobre o array de frutascom for...of:`);

for (let fruta of frutas) {
    console.log(fruta);
}