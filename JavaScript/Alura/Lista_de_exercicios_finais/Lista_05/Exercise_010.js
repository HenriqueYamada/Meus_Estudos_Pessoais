// Você está desenvolvendo um painel de vendas para a área comercial de uma empresa. O time quer
// uma visão clara de quais produtos venderam bem (mais de 100 unidades), quanto cada um
// arrecadou no total e qual deles gerou o maior faturamento.
// Crie um programa que percorra a lista de produtos com .forEach() (e use .filter() + .map()
// para os destaques) para exibir: o relatório completo, os nomes dos produtos com alto volume de
// vendas, o total arrecadado por produto e o produto mais lucrativo

const produtos = [
    { nome: "Notebook", preco: 2500, quantidadeVendida: 75 },
    { nome: "Mouse", preco: 100, quantidadeVendida: 180 },
    { nome: "Teclado", preco: 150, quantidadeVendida: 125 },
    { nome: "Monitor", preco: 900, quantidadeVendida: 95 }
];

let maisLucrativo = produtos[0];
let maiorFaturamento = produtos[0].preco * produtos[0].quantidadeVendida;

console.log("--- Relatório Comercial ---");

produtos.forEach(produto => {
    const total = produto.preco * produto.quantidadeVendida;

    console.log(
        `${produto.nome} | R$ ${produto.preco.toFixed(2)} | Qtd: ${produto.quantidadeVendida} | Total: R$ ${total.toFixed(2)}`
    );

    if (total > maiorFaturamento) {
        maiorFaturamento = total;
        maisLucrativo = produto;
    }
});

const altoVolume = produtos
    .filter(produto => produto.quantidadeVendida > 100)
    .map(produto => produto.nome);

console.log("Alto volume (> 100 un.):", altoVolume);
console.log(`Mais lucrativo: ${maisLucrativo.nome} (R$ ${maiorFaturamento.toFixed(2)})`);