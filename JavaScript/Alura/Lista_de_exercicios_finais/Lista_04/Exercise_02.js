// Um sistema de geração de senhas numéricas precisa classificar rapidamente se o código gerado é par
// ou ímpar antes de enviá-lo para a fila de atendimento.
// Crie uma arrow function chamada verificarParidade(numero) que retorne a string "PAR" ou
// "ÍMPAR" e exiba o resultado no console.

const verificarParidade = (numero) => (numero % 2 === 0 ? "PAR" : "ÍMPAR");

console.log(`O número 14 é ${verificarParidade(14)}`);
console.log(`O número 7 é ${verificarParidade(7)}`);