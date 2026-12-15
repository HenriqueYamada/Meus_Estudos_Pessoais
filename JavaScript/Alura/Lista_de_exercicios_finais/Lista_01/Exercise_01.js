// Você está desenvolvendo a tela inicial de boas-vindas para uma plataforma de cursos de tecnologia. O sistema precisa exibir uma mensagem personalizada reunindo o nome da pessoa estudante, a cidade onde mora e o curso escolhido. Crie um programa que armazene esses dados em variáveis e exiba uma mensagem formatada usando template string.

const nome = "Ana"
const cidade = "Curitiba"
const curso = "JavaScript Moderno"

console.log(`Olá, ${nome}! Seja bem-vinda ao curso de ${curso}.`)
console.log(`Localidade registrada: ${cidade}`)