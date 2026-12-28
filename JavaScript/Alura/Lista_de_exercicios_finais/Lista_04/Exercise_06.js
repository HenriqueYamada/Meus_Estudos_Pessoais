// Um sistema de estatística precisa somar todos os números inteiros compreendidos dentro de um
// intervalo fechado, inclusive se o usuário informar o limite maior antes do menor.
// Crie uma função superSomador(inicio, fim) que garanta a ordem correta dos limites e retorne a
// soma de todos os inteiros no intervalo.

function superSomador (inicio, fim) {
    if (inicio > fim) {
        let aux = inicio
        inicio = fim
        fim = aux
    }

    let soma = inicio

    for (let i = inicio + 1; i <= fim; i++) {
        soma += i
    }

    return soma
}

console.log(superSomador(1, 6));
console.log(superSomador(19, 15));