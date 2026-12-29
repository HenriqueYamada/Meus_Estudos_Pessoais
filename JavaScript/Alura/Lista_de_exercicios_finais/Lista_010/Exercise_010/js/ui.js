// Exercício 100 [CRUD #5] — Camada de UI (renderização, estado vazio, banner de erro, filtros e painel de resumo)

import api from "./api.js";

let timeoutErroId = null;

const ui = {
    mostrarErro(mensagem) {
        const banner = document.querySelector("#banner-erro");
        banner.textContent = mensagem;
        banner.classList.remove("hidden");

        if (timeoutErroId) {
            clearTimeout(timeoutErroId);
        }

        timeoutErroId = setTimeout(() => {
            banner.classList.add("hidden");
        }, 4000);
    },

    limparFormulario() {
        document.querySelector("#produto-form").reset();
        document.querySelector("#produto-id").value = "";
    },

    async preencherFormulario(id) {
        try {
            const produto = await api.buscarProdutoPorId(id);

            document.querySelector("#produto-id").value = produto.id;
            document.querySelector("#produto-nome").value = produto.nome;
            document.querySelector("#produto-categoria").value = produto.categoria;
            document.querySelector("#produto-preco").value = produto.preco;
            document.querySelector("#produto-quantidade").value = produto.quantidade;
        } catch (error) {
            ui.mostrarErro("Não foi possível carregar o produto para edição.");
        }
    },

    atualizarResumo(produtos) {
        const totalEl = document.querySelector("#total-produtos");
        const valorEstoqueEl = document.querySelector("#valor-estoque");
        const criticoEl = document.querySelector("#estoque-critico");

        let valorTotal = 0;

        produtos.forEach((produto) => {
            valorTotal += Number(produto.preco) * Number(produto.quantidade);
        });

        const criticos = produtos.filter((produto) => Number(produto.quantidade) < 5);

        totalEl.textContent = produtos.length;
        valorEstoqueEl.textContent = `R$ ${valorTotal.toFixed(2)}`;
        criticoEl.textContent = criticos.length;
    },

    aplicarFiltros() {
        const termoBusca = document.querySelector("#busca-produto").value.trim().toLowerCase();
        const categoriaSelecionada = document.querySelector("#filtro-categoria").value;
        const cards = document.querySelectorAll(".card-produto");

        cards.forEach((card) => {
            const nome = card.querySelector(".produto-nome").textContent.toLowerCase();
            const categoria = card.querySelector(".produto-categoria").textContent;

            const bateBusca = nome.includes(termoBusca);
            const bateCategoria =
                categoriaSelecionada === "Todas" || categoria === categoriaSelecionada;

            card.style.display = bateBusca && bateCategoria ? "flex" : "none";
        });
    },

    async renderizarProdutos() {
        const lista = document.querySelector("#lista-produtos");
        const mensagemVazia = document.querySelector("#mensagem-vazia");

        lista.innerHTML = "";

        try {
            const produtos = await api.buscarProdutos();
            ui.atualizarResumo(produtos);

            if (produtos.length === 0) {
                mensagemVazia.style.display = "block";
                return;
            }

            mensagemVazia.style.display = "none";

            produtos.forEach((produto) => {
                const precoNum = Number(produto.preco);
                const qtdNum = Number(produto.quantidade);

                const li = document.createElement("li");
                li.classList.add("card-produto");
                if (qtdNum < 5) {
                    li.classList.add("critico");
                }
                li.setAttribute("data-id", produto.id);

                const topo = document.createElement("div");

                const categoria = document.createElement("span");
                categoria.classList.add("produto-categoria");
                categoria.textContent = produto.categoria;

                const nome = document.createElement("h3");
                nome.classList.add("produto-nome");
                nome.textContent = produto.nome;

                const detalhes = document.createElement("div");
                detalhes.classList.add("produto-detalhes");

                const preco = document.createElement("span");
                preco.textContent = `R$ ${precoNum.toFixed(2)}`;

                const quantidade = document.createElement("span");
                quantidade.textContent = `${qtdNum} un.`;

                detalhes.append(preco, quantidade);
                topo.append(categoria, nome, detalhes);

                const acoes = document.createElement("div");
                acoes.classList.add("card-acoes");

                const btnEditar = document.createElement("button");
                btnEditar.type = "button";
                btnEditar.classList.add("botao-editar");
                btnEditar.textContent = "Editar";
                btnEditar.onclick = () => ui.preencherFormulario(produto.id);

                const btnExcluir = document.createElement("button");
                btnExcluir.type = "button";
                btnExcluir.classList.add("botao-excluir");
                btnExcluir.textContent = "Excluir";
                btnExcluir.onclick = async () => {
                    try {
                        await api.excluirProduto(produto.id);
                        await ui.renderizarProdutos();
                    } catch (error) {
                        ui.mostrarErro("Não foi possível excluir o produto.");
                    }
                };

                acoes.append(btnEditar, btnExcluir);
                li.append(topo, acoes);
                lista.appendChild(li);
            });

            ui.aplicarFiltros();
        } catch (error) {
            ui.mostrarErro("Falha ao carregar os produtos do servidor.");
        }
    }
};

export default ui;