// Você está desenvolvendo um módulo para o controle de estoque de uma papelaria. O gerente precisa
// identificar rapidamente quais itens estão com quantidade abaixo de 10 unidades e aplicar um aviso
// de reposição apenas nesses produtos.
// Crie um programa que use .filter() para separar os itens com estoque baixo e .map() para gerar
// uma nova lista apenas com os nomes formatados em maiúsculas, exibindo o resultado no console.

const estoque = [
    { nome: "Caderno", quantidade: 25 },
    { nome: "Caneta Azul", quantidade: 6 },
    { nome: "Borracha", quantidade: 4 },
    { nome: "Mochila", quantidade: 12 }
];

const itensEstoqueBaixo = estoque
    .filter(item => item.quantidade < 10)
    .map(item => item.nome.toUpperCase());

console.log("Itens que precisam de reposição:", itensEstoqueBaixo);