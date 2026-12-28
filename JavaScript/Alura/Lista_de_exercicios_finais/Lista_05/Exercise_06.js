// A organização de um workshop precisa gerar a lista final de crachás apenas para os inscritos que
// tiveram a inscrição confirmada e possuem 18 anos ou mais.
// Crie um programa que encadeie ou combine .filter() para selecionar os participantes autorizados
// e .map() para extrair apenas os nomes em um novo array.

const inscritos = [
    { nome: "Beatriz", idade: 22, confirmado: true },
    { nome: "Rafael", idade: 17, confirmado: true },
    { nome: "Carla", idade: 30, confirmado: false },
    { nome: "Diego", idade: 19, confirmado: true }
];

const crachasLiberados = inscritos
    .filter(inscrito => inscrito.idade >= 18 && inscrito.confirmado)
    .map(inscrito => inscrito.nome);

console.log("Crachás liberados:", crachasLiberados);
