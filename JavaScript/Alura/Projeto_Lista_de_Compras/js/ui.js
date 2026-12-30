import Item from "./Item.js";

// Formulário e feedback
const formTitulo = document.getElementById("form-titulo");
const formItem = document.getElementById("form-item");
const inputId = document.getElementById("item-id");
const inputNome = document.getElementById("item-nome");
const inputQuantidade = document.getElementById("item-quantidade");
const inputPreco = document.getElementById("item-preco");
const selectCategoria = document.getElementById("item-categoria");
const formErro = document.getElementById("form-erro");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// Resumo da lista
const resumoTotal = document.getElementById("resumo-total");
const resumoComprado = document.getElementById("resumo-comprado");
const resumoItens = document.getElementById("resumo-itens");

// Lista e estado vazio
const listaItens = document.getElementById("lista-itens");
const listaVazia = document.getElementById("lista-vazia");

function renderizarLista(itens) {
    listaItens.innerHTML = ""

    if (itens.length === 0) {
        listaVazia.hidden = false
        return
    }

    listaVazia.hidden = true

    itens.forEach((item) => {
        const itemDeCompra = document.createElement("li")
        itemDeCompra.classList.add("item")
        if (item.comprado) {
            itemDeCompra.classList.add("comprado")
        }
        itemDeCompra.dataset.id = item.id

        const marcadorCheckbox = document.createElement("input")
        marcadorCheckbox.type = "checkbox"
        marcadorCheckbox.classList.add("item-check")
        marcadorCheckbox.dataset.acao = "alternar"
        marcadorCheckbox.checked = item.comprado
        marcadorCheckbox.setAttribute("aria-label", `Marcar ${item.nome} como comprado`)

        const itemInfo = document.createElement("div")
        itemInfo.classList.add("item-info")

        const itemNome = document.createElement("span")
        itemNome.classList.add("item-nome")
        itemNome.textContent = item.nome

        const itemCategoria = document.createElement("span")
        itemCategoria.classList.add("item-categoria")
        itemCategoria.textContent = item.categoria

        const itemDetalhe = document.createElement("span")
        itemDetalhe.classList.add("item-detalhe")

        const itemQuantidade = document.createElement("span")
        itemQuantidade.classList.add("item-quantidade")
        itemQuantidade.textContent = item.quantidade

        const itemPreco = document.createElement("span")
        itemPreco.classList.add("item-preco")
        itemPreco.textContent = Item.formatarMoeda(item.preco)

        itemDetalhe.append(itemQuantidade, " x ", itemPreco)
        itemInfo.append(itemNome)
        itemInfo.append(itemCategoria)
        itemInfo.append(itemDetalhe)

        const subtotal = document.createElement("strong")
        subtotal.classList.add("item-subtotal")
        subtotal.textContent = Item.formatarMoeda(item.calcularSubtotal())

        const itemAcoes = document.createElement("div")
        itemAcoes.classList.add("item-acoes")

        const btnEditar = document.createElement("button")
        btnEditar.type = "button"
        btnEditar.classList.add("btn", "btn-pequeno", "btn-editar")
        btnEditar.dataset.acao = "editar"
        btnEditar.textContent = "Editar"

        const btnExcluir = document.createElement("button")
        btnExcluir.type = "button"
        btnExcluir.classList.add("btn", "btn-pequeno", "btn-excluir")
        btnExcluir.dataset.acao = "excluir"
        btnExcluir.textContent = "Excluir"

        itemAcoes.append(btnEditar)
        itemAcoes.append(btnExcluir)

        itemDeCompra.append(marcadorCheckbox)
        itemDeCompra.append(itemInfo)
        itemDeCompra.append(subtotal)
        itemDeCompra.append(itemAcoes)
        listaItens.append(itemDeCompra)
    })
}

function atualizarResumo(itens) {
    const total = itens.reduce((acumulador, item) => {
        return acumulador + item.calcularSubtotal()
    }, 0)

    const totalComprado = itens.filter((item) => item.comprado).reduce((acumulador, item) =>{
        return acumulador + item.calcularSubtotal()
    }, 0)

    resumoTotal.textContent = Item.formatarMoeda(total)
    resumoComprado.textContent = Item.formatarMoeda(totalComprado)
    resumoItens.textContent = itens.length
}

function preencherFormulario(item) {
    inputId.value = item.id
    inputNome.value = item.nome
    inputQuantidade.value = item.quantidade
    inputPreco.value = item.preco
    selectCategoria.value = item.categoria

    formTitulo.textContent = "Editar item"
    btnSalvar.textContent = "Salvar alterações"

    btnCancelar.hidden = false

    formErro.textContent = ""
    formErro.hidden = true

    inputNome.focus()
}

function limparFormulario() {
    formItem.reset()
    inputId.value = ""

    formTitulo.textContent = "Adicionar item"
    btnSalvar.textContent = "Adicionar"

    btnCancelar.hidden = true
    formErro.textContent = ""
    formErro.hidden = true
}

function mostrarErro(mensagem) {
    formErro.textContent = mensagem
    formErro.hidden = false
}

export { renderizarLista, atualizarResumo, preencherFormulario, limparFormulario, mostrarErro }