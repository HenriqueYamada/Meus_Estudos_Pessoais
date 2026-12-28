// Um sistema de reservas de assentos precisa gerar automaticamente uma lista contendo todos os
// números de poltronas dentro de um intervalo informado (início e fim inclusivos).
// Crie uma função criaArrNum(inicio, fim) que monte e retorne um array preenchido com a
// sequência usando .push() .

function criaArrNum(inicio, fim) {
    const listaNums = []

    for (let i = inicio; i <= fim; i++) {
        listaNums.push(i)
    }

    return listaNums
}

console.log(criaArrNum(12, 18));