// 1. String - Nome de usuário, mensagens, textos
let usuario = "Sara";
let mensagem = `Bem vinda, ${usuario}`;
console.log(`\n1. String: ${mensagem} | Tipo: ${typeof mensagem}\n`);

// 2. Number - Idade, notas, cálculos
let preco = 19.99;
let quantidade = 3;
let total = preco * quantidade;
console.log(`2. Number: Total da compra = R$${total} | Tipo ${typeof total}\n`);

// 3. Bigint - grande quantidade de números
let idBlockchain = 1234567890;
console.log(`3. Bigint (ID Blockchain): ${idBlockchain} | Tipo: ${typeof idBlockchain}\n`);

// 4. Boolean - Controle de fluxo, condições, status
let estaLogado = true;
console.log(`4. Boolean: ${estaLogado} | Tipo: ${typeof estaLogado}`);
if (estaLogado) {
    console.log(`Usuário está logado!\n`);
} else {
    console.log(`Usuário não está logado :(\n`);
}

// 5. Undefined - Variável ainda não definida (ex: cadastro incompleto)
let telefone;
console.log(`5. Undefined - Telefone: ${telefone} | Tipo: ${typeof telefone}\n`);

// 6. Symbol - Usado para criar identificadores (ex: chave de objeto, senha)
let chave1 = Symbol(`chaveAPI`);
let chave2 = Symbol(`chaveAPI`);
console.log(`6. Symbol: São iguais? ${chave1 == chave2}\n`) // false

// 7. Null - Valor intencionalmente vazio (ex: campo sem resopsta)
let resposta = null;
console.log(`7. Null - Resposta ainda não recebida: ${resposta} | Tipo: ${typeof resposta}\n`);

// Exemplo prático combinado
console.log(`8. Exemplo prático combinado:`);
let aluno = {
    nome: "Lucas",
    idade: 17,
    matricula: 1234567890,
    matriculaAtiva: true,
    telefone: undefined,
    chaveDeAcesso: Symbol("chaveDeAcesso"),
    responsavel: null
};
console.log(`Objeto aluno com diferentes tipos primitivos:\n${(JSON.stringify(aluno))}\n`);
console.log(`Objeto impresso sem conversão:`)
console.log(aluno);