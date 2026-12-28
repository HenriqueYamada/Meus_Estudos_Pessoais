// Em uma auditoria de sorteios, o sistema gera uma sequência de 15 números inteiros aleatórios entre 1
// e 10 e, em seguida, verifica quantas vezes um número-chave escolhido pelo auditor apareceu e em
// quais posições do array ele foi sorteado.
// Crie um programa que preencha o array com 15 números usando for , Math.random() e .push() , e
// depois utilize .forEach() para registrar os índices onde a chave foi encontrada e o total de
// ocorrências.

const listaSorteados = [];
const indicesDaChave = [];
const chave = 7;

for (let i = 0; i < 15; i++) {
    const numAleatorio = Math.floor(Math.random() * 10) + 1;
    listaSorteados.push(numAleatorio);
}

listaSorteados.forEach((sorteado, index) => {
    if (chave === sorteado) {
        indicesDaChave.push(index);
    }
});

console.log("Sorteados:", listaSorteados);
console.log(`Chave ${chave} encontrada nas posições:`, indicesDaChave);
console.log(`Total de ocorrências: ${indicesDaChave.length}`);