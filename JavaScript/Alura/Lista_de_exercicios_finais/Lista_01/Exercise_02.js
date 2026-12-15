// Ao receber dados de um formulário recém-criado, a equipe de qualidade precisa confirmar se cada informação está sendo guardada com o tipo primitivo correto antes de enviá-la para o banco de dados. Crie um programa que declare variáveis com diferentes valores e exiba no console o valor e o tipo de cada uma utilizando o operador typeof .

const usuario = "Marcos"; 
const idade = 28; 
const altura = 1.75; 
const ativo = true;
let observacao;

console.log(`Usuário: ${usuario} | Tipo: ${typeof(usuario)}`)
console.log(`Idade: ${idade} | Tipo: ${typeof(idade)}`)
console.log(`Altura: ${altura} | Tipo: ${typeof(altura)}`)
console.log(`Ativo: ${ativo} | Tipo: ${typeof(ativo)}`)
console.log(`Observação: ${observacao} | Tipo: ${typeof(observacao)}`)