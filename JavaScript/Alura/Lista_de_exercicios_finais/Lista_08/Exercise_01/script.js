// Uma loja virtual disponibilizou o catálogo inicial em um arquivo produtos.json . Antes de montar os
// cards na tela, você precisa buscar esses dados de forma assíncrona e verificar o conteúdo no console.
// Crie uma função async function carregarProdutos() que utilize await
// fetch("./produtos.json") e await resposta.json() para exibir o nome e o preço de cada item
// com .forEach() .

async function carregarProdutos() {
    const resposta = await fetch("produtos.json")
    const dados = await resposta.json()

    dados.forEach(dado => {
        console.log(`${dado.nome} - R$ ${dado.preco.toFixed(2)}`)
    });
}

carregarProdutos()