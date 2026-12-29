// Exercício 100 [CRUD #5] — Orquestração (DOMContentLoaded, validação com new Produto() em try/catch, submit único e cancelar)

import Produto from "./Produto.js";
import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarProdutos();

    const formulario = document.querySelector("#produto-form");
    const btnCancelar = document.querySelector("#botao-cancelar");
    const campoBusca = document.querySelector("#busca-produto");
    const filtroCategoria = document.querySelector("#filtro-categoria");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const id = document.querySelector("#produto-id").value;
        const nome = document.querySelector("#produto-nome").value;
        const categoria = document.querySelector("#produto-categoria").value;
        const preco = document.querySelector("#produto-preco").value;
        const quantidade = document.querySelector("#produto-quantidade").value;

        try {
            const produtoValidado = new Produto(nome, categoria, preco, quantidade);

            const dadosProduto = {
                nome: produtoValidado.nome,
                categoria: produtoValidado.categoria,
                preco: produtoValidado.preco,
                quantidade: produtoValidado.quantidade
            };

            if (id) {
                await api.editarProduto({ id, ...dadosProduto });
            } else {
                await api.salvarProduto(dadosProduto);
            }

            await ui.renderizarProdutos();
            ui.limparFormulario();
        } catch (erro) {
            ui.mostrarErro(erro.message || "Erro ao salvar o produto.");
        }
    });

    btnCancelar.addEventListener("click", () => {
        ui.limparFormulario();
    });

    campoBusca.addEventListener("input", () => {
        ui.aplicarFiltros();
    });

    filtroCategoria.addEventListener("change", () => {
        ui.aplicarFiltros();
    });
});