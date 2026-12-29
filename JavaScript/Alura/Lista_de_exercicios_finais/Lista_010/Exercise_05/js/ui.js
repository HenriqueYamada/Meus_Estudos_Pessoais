// Exercício 95 [CRUD #4] — Camada de UI (renderização, estado vazio, preenchimento de formulário e limpeza)

import api from "./api.js";

const ui = {
    async preencherFormulario(id) {
        try {
            const receita = await api.buscarReceitaPorId(id);

            document.querySelector("#receita-id").value = receita.id;
            document.querySelector("#receita-titulo").value = receita.titulo;
            document.querySelector("#receita-categoria").value = receita.categoria;
            document.querySelector("#receita-ingredientes").value = receita.ingredientes;
        } catch (error) {
            alert("Não foi possível carregar os dados da receita para edição.");
        }
    },

    limparFormulario() {
        document.querySelector("#receita-form").reset();
        document.querySelector("#receita-id").value = "";
    },

    async renderizarReceitas() {
        const lista = document.querySelector("#lista-receitas");
        const mensagemVazia = document.querySelector("#mensagem-vazia");

        lista.innerHTML = "";

        try {
            const receitas = await api.buscarReceitas();

            if (receitas.length === 0) {
                mensagemVazia.style.display = "block";
                return;
            }

            mensagemVazia.style.display = "none";

            receitas.forEach((receita) => {
                const li = document.createElement("li");
                li.classList.add("card-receita");
                li.setAttribute("data-id", receita.id);

                const conteudo = document.createElement("div");

                const categoria = document.createElement("span");
                categoria.classList.add("receita-categoria");
                categoria.textContent = receita.categoria;

                const titulo = document.createElement("h3");
                titulo.classList.add("receita-titulo");
                titulo.textContent = receita.titulo;

                const ingredientes = document.createElement("p");
                ingredientes.classList.add("receita-ingredientes");
                ingredientes.textContent = receita.ingredientes;

                conteudo.append(categoria, titulo, ingredientes);

                const acoes = document.createElement("div");
                acoes.classList.add("card-acoes");

                const btnEditar = document.createElement("button");
                btnEditar.type = "button";
                btnEditar.classList.add("botao-editar");
                btnEditar.textContent = "Editar";
                btnEditar.onclick = () => ui.preencherFormulario(receita.id);

                const btnExcluir = document.createElement("button");
                btnExcluir.type = "button";
                btnExcluir.classList.add("botao-excluir");
                btnExcluir.textContent = "Excluir";
                btnExcluir.onclick = async () => {
                    try {
                        await api.excluirReceita(receita.id);
                        await ui.renderizarReceitas();
                    } catch (error) {
                        alert("Não foi possível excluir a receita.");
                    }
                };

                acoes.append(btnEditar, btnExcluir);
                li.append(conteudo, acoes);
                lista.appendChild(li);
            });
        } catch (error) {
            alert("Erro ao carregar as receitas.");
        }
    }
};

export default ui;