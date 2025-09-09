let series = ['The Big Bang Theory', 'Vikings', 'Game of Thrones', 'Supernatural', 'The Walking Dead', 'Mr. Pickles', 'Breaking Bad', 'Better Call Saul', 'Stranger Things', 'The Office'];

// a) Exiba o primeiro e o último elemento.
console.log(`a) Exiba o primeiro e o último elemento.`)
console.log(`Primeiro elemento do array 'séries': ${series[0]}`);
console.log(`Úlitmo elemento do array 'séries': ${series[series.length-1]}`);

// b) Substitua o terceiro elemento por um novo valor.
console.log(`\nb) Substitua o terceiro elemento por um novo valor.`)
console.log(`Antes da alteração: ${series.join(", ")}`)
series[2] = 'Peaky Blinders';
console.log(`Depois da alteração: ${series.join(", ")}`)

// c) Adicione um novo elemento ao final com .push()
console.log(`\nc) Adicione um novo elemento ao final com .push()`)
series.push('The Boys');
console.log(series);

// d) Remova o primeiro elemento com .shift()
console.log(`\nd) Remova o primeiro elemento com .shift()`)
console.log(`Antes da alteração: ${series.join(", ")}`)
series.shift();
console.log(`Depois da alteração: ${series.join(", ")}\n`)


