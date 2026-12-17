// Você está criando o motor de testes de um jogo de adivinhação. O sistema escolhe um número
// secreto fixo entre 1 e 20 e um robô sorteia números aleatórios até conseguir acertar o alvo.
// Crie um programa usando while e Math.floor(Math.random() * 20) + 1 que simule os sorteios
// até encontrar o número secreto, exibindo quantas tentativas foram necessárias.

function geradorNumerosAleatorios() {
    return Math.floor(Math.random() * 20) + 1
}

const numeroSecreto = 12;
let numeroAleatorio = geradorNumerosAleatorios()
const tentativas = []

while (numeroSecreto !== numeroAleatorio) {
    tentativas.push(numeroAleatorio)
    numeroAleatorio = geradorNumerosAleatorios()
}

console.log(`Número secreto ${numeroSecreto} encontrado em ${tentativas.length + 1} tentativas!`)