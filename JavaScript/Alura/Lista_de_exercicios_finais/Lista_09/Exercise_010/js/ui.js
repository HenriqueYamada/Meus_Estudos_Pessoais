// Exercício 90 [CRUD #3] — Camada de UI (renderização, estado vazio, totalizador e preenchimento de formulário)

import api from "./api.js";

const ui = {
    async preencherFormulario(id) {
        try {
            const despesa = await api.buscarDespesaPorId(id);

            document.querySelector("#despesa-id").value = despesa.id;
            document.querySelector("#despesa-descricao").value = despesa.descricao;
            document.querySelector("#despesa-valor").value = despesa.valor;
            document.querySelector("#despesa-categoria").value = despesa.categoria;
        } catch (error) {
            alert("Não foi possível carregar os dados da despesa para edição.");
        }
    },

    limparFormulario() {
        document.querySelector("#despesa-form").reset();
        document.querySelector("#despesa-id").value = "";
    },

    async renderizarDespesas() {
        const lista = document.querySelector("#lista-despesas");
        const mensagemVazia = document.querySelector("#mensagem-vazia");
        const totalElemento = document.querySelector("#total-despesas");

        lista.innerHTML = "";

        try {
            const despesas = await api.buscarDespesas();
            let total = 0;

            if (despesas.length === 0) {
                mensagemVazia.style.display = "block";
                totalElemento.textContent = "R$ 0.00";
                return;
            }

            mensagemVazia.style.display = "none";

            despesas.forEach((despesa) => {
                const valorNumerico = Number(despesa.valor);
                total += valorNumerico;

                const li = document.createElement("li");
                li.classList.add("item-despesa");
                li.setAttribute("data-id", despesa.id);

                const info = document.createElement("div");
                info.classList.add("despesa-info");

                const descricao = document.createElement("span");
                descricao.classList.add("despesa-descricao");
                descricao.textContent = despesa.descricao;

                const categoria = document.createElement("span");
                categoria.classList.add("despesa-categoria");
                categoria.textContent = despesa.categoria;

                info.append(descricao, categoria);

                const direita = document.createElement("div");
                direita.classList.add("despesa-direita");

                const valor = document.createElement("span");
                valor.classList.add("despesa-valor");
                valor.textContent = `R$ ${valorNumerico.toFixed(2)}`;

                const btnEditar = document.createElement("button");
                btnEditar.type = "button";
                btnEditar.classList.add("botao-editar");
                btnEditar.textContent = "Editar";
                btnEditar.onclick = () => ui.preencherFormulario(despesa.id);

                const btnExcluir = document.createElement("button");
                btnExcluir.type = "button";
                btnExcluir.classList.add("botao-excluir");
                btnExcluir.textContent = "Excluir";
                btnExcluir.onclick = async () => {
                    try {
                        await api.excluirDespesa(despesa.id);
                        await ui.renderizarDespesas();
                    } catch (error) {
                        alert("Não foi possível excluir a despesa.");
                    }
                };

                direita.append(valor, btnEditar, btnExcluir);
                li.append(info, direita);
                lista.appendChild(li);
            });

            totalElemento.textContent = `R$ ${total.toFixed(2)}`;
        } catch (error) {
            console.error(error);
        }
    }
};

export default ui;