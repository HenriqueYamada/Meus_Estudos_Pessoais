import Produto from "./Produto.js";
import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#form-produto");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nome = document.querySelector("#input-nome").value;
        const categoria = document.querySelector("#input-categoria").value;
        const preco = document.querySelector("#input-preco").value;
        const quantidade = document.querySelector("#input-quantidade").value;

        try {
            const novoProduto = new Produto(nome, categoria, preco, quantidade);

            const dadosParaApi = {
                nome: novoProduto.nome,
                categoria: novoProduto.categoria,
                preco: novoProduto.preco,
                quantidade: novoProduto.quantidade
            };

            const salvo = await api.salvarProduto(dadosParaApi);
            console.log("Produto salvo na API:", salvo);
            formulario.reset();
        } catch (erro) {
            ui.mostrarErro(erro.message);
        }
    });
});