// Durante o turno da manhã em um depósito, o sistema registra movimentações rápidas de entrada e
// saída de um único produto usando operadores de atribuição e incremento.
// Crie um programa que parta de um estoque inicial, adicione um lote, registre uma venda, aplique
// dois ajustes unitários de entrada ( + ) e um ajuste unitário de saída ( - ), exibindo o saldo final.

let estoque = 50;
const loteEntrada = 20;
const vendaManha = 15

console.log(`Estoque inicial: ${estoque}`)

estoque += loteEntrada
estoque -= vendaManha
estoque++
estoque++
estoque--

console.log(`Após movimentações do turno: ${estoque}`)