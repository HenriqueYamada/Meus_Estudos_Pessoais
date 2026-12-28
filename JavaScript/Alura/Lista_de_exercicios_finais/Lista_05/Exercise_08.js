// Um professor precisa de um resumo completo sobre o desempenho da turma em uma prova. Ele quer
// saber qual foi a média geral, quantos alunos ficaram acima da média, qual foi a maior nota e em quais
// posições (índices) da lista essa maior nota apareceu.
// Crie um programa que percorra o array com .forEach() (sem usar métodos de ordenação) para
// calcular a média, identificar a maior nota, contar os alunos acima da média usando .filter() e
// listar os índices da maior nota.

const notas = [6.5, 9.0, 7.5, 9.0, 5.0, 8.0];
const indicesMaiorNota = [];
let soma = 0;
let maiorNota = notas[0];

notas.forEach(nota => {
    soma += nota;

    if (nota > maiorNota) {
        maiorNota = nota;
    }
});

const media = soma / notas.length;
const contadorAcimaMedia = notas.filter(nota => nota > media).length;

notas.forEach((nota, index) => {
    if (nota === maiorNota) {
        indicesMaiorNota.push(index);
    }
});

console.log(`Média da turma: ${media.toFixed(2)}`);
console.log(`Alunos acima da média: ${contadorAcimaMedia}`);
console.log(`Maior nota: ${maiorNota.toFixed(2)}`);
console.log("Posições da maior nota:", indicesMaiorNota);