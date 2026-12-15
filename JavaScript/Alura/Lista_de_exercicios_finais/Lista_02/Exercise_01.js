// Uma locadora de carros precisa validar automaticamente se um cliente pode retirar um veículo na
// agência. Pelas regras da empresa, a pessoa precisa ter 21 anos ou mais e possuir CNH ativa.
// Crie um programa que verifique essas duas condições usando o operador lógico & e exiba se a
// locação está liberada ou negada

const nome = "Lucas";
const idade = 21;
const possuiCNH = true;

const permissaoPelaIdade = idade >= 21
const locacao = (permissaoPelaIdade && possuiCNH) ? "liberado(a)" : "negado(a)"

console.log(`Situação de locação do(a) ${nome}: ${locacao}`)