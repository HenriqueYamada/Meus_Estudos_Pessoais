// Em um módulo matemático de baixo nível, você precisa implementar sua própria função de
// exponenciação sem utilizar o operador * nem Math.pow() , multiplicando a base por ela mesma
// dentro de um laço.
// Crie uma função calculaPotencia(base, expoente) que retorne o resultado da potência
// (considere que expoente 0 retorna 1).

function calculaPotencia(base, expoente) {
    let resultado = 1;

    for (let i = 0; i < expoente; i++) {
        resultado *= base;
    }

    return resultado;
}

console.log(calculaPotencia(4, 3));  // 64
console.log(calculaPotencia(10, 2)); // 100
console.log(calculaPotencia(7, 0));  // 1