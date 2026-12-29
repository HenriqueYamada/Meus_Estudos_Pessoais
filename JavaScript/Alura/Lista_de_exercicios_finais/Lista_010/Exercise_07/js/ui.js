const ui = {
    atualizarResumo(produtos) {
        const totalItensEl = document.querySelector("#total-itens");
        const valorEstoqueEl = document.querySelector("#valor-estoque");
        const estoqueCriticoEl = document.querySelector("#estoque-critico");

        let valorTotal = 0;

        produtos.forEach((produto) => {
            valorTotal += Number(produto.preco) * Number(produto.quantidade);
        });

        const criticos = produtos.filter((produto) => Number(produto.quantidade) < 5);

        totalItensEl.textContent = produtos.length;
        valorEstoqueEl.textContent = `R$ ${valorTotal.toFixed(2)}`;
        estoqueCriticoEl.textContent = criticos.length;
    }
};

export default ui;