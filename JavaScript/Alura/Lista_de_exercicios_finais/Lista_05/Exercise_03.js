// O painel de uma escola exibe os comunicados importantes do dia. Para facilitar a leitura dos alunos,
// cada aviso deve aparecer numerado a partir do número 1.
// Crie um programa que percorra o array usando .forEach() (aproveitando o segundo parâmetro de
// índice) e exiba cada aviso numerado sequencialmente.

const avisos = [
    "Entrega de trabalhos até sexta-feira",
    "Biblioteca aberta até às 20h",
    "Inscrições para monitoria abertas"
];

avisos.forEach((aviso, indice) => {
    console.log(`${indice + 1}. ${aviso}`)
})