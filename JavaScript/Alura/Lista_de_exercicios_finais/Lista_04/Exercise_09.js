// Em análise combinatória, o fatorial de um número inteiro não negativo ( n! ) é definido de forma
// recursiva: 0! = 1 , 1! = 1 e n! = n * (n - 1)! . Esse padrão exige atenção ao caso base para
// evitar loops infinitos.
// Crie uma função recursiva fatorial usando expressão de função nomeada ( const fatorial =
// function f(num) { . } ) que valide se o número é negativo e retorne o fatorial calculado.

const fatorial = function f(num) {
    if (num < 0) return "Valor inválido";
    if (num === 0 || num === 1) return 1;

    return num * f(num - 1);
}

let resultado = 1

console.log(`5! = ${fatorial(5)}`);
console.log(`0! = ${fatorial(0)}`);
console.log(`-2! = ${fatorial(-2)}`);