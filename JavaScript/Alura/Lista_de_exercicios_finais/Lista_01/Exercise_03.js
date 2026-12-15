// Uma escola de idiomas aplicará um reajuste anual padrão sobre o valor atual das mensalidades dos alunos. O setor financeiro quer visualizar rapidamente o valor do acréscimo e a nova mensalidade final. Crie um programa que calcule o valor do aumento e o novo valor da mensalidade, exibindo ambos com duas casas decimais.

const mensalidadeAtual = 320; 
const percentualReajuste = 8;

const reajuste = 320 * 8 / 100;
const mensalidadeNova = mensalidadeAtual + reajuste;

console.log(`Mensalidade atual: R$ ${mensalidadeAtual}`)
console.log(`Valor do reajuste (${percentualReajuste}%): R$ ${reajuste}`)
console.log(`Nova mensalidade: R$ ${mensalidadeNova}`)