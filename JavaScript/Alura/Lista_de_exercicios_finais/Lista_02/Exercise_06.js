// Você está implementando o núcleo de uma calculadora que aceita as quatro operações básicas:
// "soma" , "subtracao" , "multiplicacao" e "divisao" . Para evitar resultados inválidos, o sistema
// deve impedir divisões por zero.
// Crie um programa que execute a operação informada, trate a divisão por zero com uma mensagem
// de aviso e informe caso a operação seja inválida.

function adicao(num1, num2) {
    const resultado = num1 + num2 
    console.log(`Resultado: ${resultado}`)
}

function subtracao(num1, num2) {
    const resultado = num1 - num2
    console.log(`Resultado: ${resultado}`)
}

function multiplicacao(num1, num2) {
    const resultado = num1 * num2
    console.log(`Resultado: ${resultado}`)
}

function divisao(num1, num2) {
    if (num2 === 0) {
        console.log("Não é possível dividir por 0")
        return
    }

    const resultado = num1 / num2
    console.log(`Resultado: ${resultado}`)
}

const operacoes = {
    soma: adicao,
    subtracao: subtracao,
    multiplicacao: multiplicacao,
    divisao: divisao
};

const num1 = 15;
const num2 = 0;
const operacao = "divisao";

const executarOperacao = operacoes[operacao] ?? (() => console.log("Opção inválida!"))
executarOperacao(num1, num2)