import { renderizarLista, atualizarResumo, preencherFormulario, limparFormulario, mostrarErro } from "./ui.js";
import api from "./api.js";
import Item from "./Item.js";

// Estado local
let itensAtuais = [];

const formItem = document.getElementById("form-item");
const inputId = document.getElementById("item-id");
const inputNome = document.getElementById("item-nome");
const inputQuantidade = document.getElementById("item-quantidade");
const inputPreco = document.getElementById("item-preco");
const selectCategoria = document.getElementById("item-categoria");
const btnCancelar = document.getElementById("btn-cancelar");
const filtroBusca = document.getElementById("filtro-busca");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroStatus = document.getElementById("filtro-status");

const listaItens = document.getElementById("lista-itens");

async function carregarItens() {
    try {
        const dados = await api.buscarItens();
        itensAtuais = dados.map((item) => new Item(item));
        aplicarFiltros(); 
        atualizarResumo(itensAtuais);
    } catch (error) {
        console.error("Não foi possível carregar os itens:", error);
        mostrarErro("Não foi possível carregar os itens.");
    }
}

function aplicarFiltros() {
    const termo = filtroBusca.value.trim().toLowerCase();
    const categoria = filtroCategoria.value;
    const status = filtroStatus.value;

    const itensFiltrados = itensAtuais
        .filter((item) => {
            const bateNome = item.nome.toLowerCase().includes(termo);
            const bateCategoria = categoria === "todas" || item.categoria === categoria;
            const bateStatus =
                status === "todos" ||
                (status === "pendentes" && !item.comprado) ||
                (status === "comprados" && item.comprado);

            return bateNome && bateCategoria && bateStatus;
        })
        .sort((a, b) => Number(a.comprado) - Number(b.comprado));

    renderizarLista(itensFiltrados);
}

document.addEventListener("DOMContentLoaded", () => {
    carregarItens();

    btnCancelar.addEventListener("click", () => {
        limparFormulario()
    })

    formItem.addEventListener("submit", async (event) => {
        event.preventDefault()

        const id = inputId.value;
        let comprado = false;

        if (id) {
            const itemExistente = itensAtuais.find((item) => String(item.id) === String(id));
            if (itemExistente) {
                comprado = itemExistente.comprado;
            }
        }

        try {
            const item = new Item({
                id,
                nome: inputNome.value,
                quantidade: inputQuantidade.value,
                preco: inputPreco.value,
                categoria: selectCategoria.value,
                comprado
            });

            if (id) {
                await api.editarItem(item)
            } else {
                await api.salvarItem(item)
            }

            limparFormulario();
            await carregarItens();

        } catch (error) {
            console.error("Erro ao salvar o item:", error);
            mostrarErro(error.message || "Não foi possível salvar o item.");
        }
    })

    listaItens.addEventListener("click", async (event) => {
        const botao = event.target.closest("[data-acao]");
        if (!botao) return;

        const acao = botao.dataset.acao;
        const li = botao.closest("li");
        if (!li) return;

        const id = li.dataset.id;

        if (acao === "editar") {
            const item = itensAtuais.find((item) => String(item.id) === String(id));
            if (item) {
                preencherFormulario(item);
            }
        }

        if (acao === "excluir") {
            try {
                await api.excluirItem(id);
                await carregarItens();
            } catch (error) {
                console.error("Erro ao excluir o item:", error);
                mostrarErro("Não foi possível excluir o item.");
            }
        }
    });

    listaItens.addEventListener("change", async (event) => {
        const checkbox = event.target;
        if (checkbox.dataset.acao !== "alternar") return;

        const li = checkbox.closest("li");
        if (!li) return;

        const id = li.dataset.id;
        const item = itensAtuais.find((item) => String(item.id) === String(id));
        if (!item) return;

        try {
            item.alternarComprado();
            await api.editarItem(item);
            await carregarItens();
        } catch (error) {
            console.error("Erro ao atualizar status do item:", error);
            mostrarErro("Não foi possível atualizar o status do item.");
            checkbox.checked = !checkbox.checked;
        }
    });

    filtroBusca.addEventListener("input", aplicarFiltros);
    filtroCategoria.addEventListener("change", aplicarFiltros);
    filtroStatus.addEventListener("change", aplicarFiltros);
});