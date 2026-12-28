// Você está refatorando o módulo financeiro de uma aplicação para evitar duplicação de código. Em vez
// de criar várias estruturas condicionais, a arquitetura usará uma função principal que recebe a operação
// matemática desejada como callback.
// Crie funções pequenas para soma , subtrai , multiplica e divide (tratando divisão por zero) e
// uma função calcula(fnOperacao, valorA, valorB) que execute o callback recebido e retorne o
// resultado.

const soma = (a, b) => a + b
const subtrai = (a, b) => a - b
const multiplica = (a, b) => a * b
const divide = (a, b) => (b === 0 ? "Erro - divisão por zero" : a / b)

function calcula (funcao, num1, num2) {
    return funcao(num1, num2)
}

console.log("Soma:", calcula(soma, 12, 8));
console.log("Multiplicação:", calcula(multiplica, 5, 6));
console.log("Divisão:", calcula(divide, 10, 0));

