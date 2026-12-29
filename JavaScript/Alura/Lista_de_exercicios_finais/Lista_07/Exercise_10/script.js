// Exercício 70 [CRUD #1] — Despensa Inteligente / Lista de Compras
// Implemente aqui toda a lógica do CRUD usando DOM + localStorage (chave: "compras").

const btnAbrirForm = document.querySelector(".btn-abrir-form");
const formCompra = document.querySelector("#form-compra");
const inputNome = document.querySelector("#input-nome");
const inputQuantidade = document.querySelector("#input-quantidade");
const listaCompras = document.querySelector("#lista-compras");
const btnRemoverComprados = document.querySelector("#btn-remover-comprados");
const btnLimparLista = document.querySelector("#btn-limpar-lista");

let compras = JSON.parse(localStorage.getItem("compras")) || [];

function salvarCompras() {
    localStorage.setItem("compras", JSON.stringify(compras));
}

function criarElementoCompra(compra) {
    const li = document.createElement("li");
    li.classList.add("item-compra");

    if (compra.comprado) {
        li.classList.add("item-comprado");
    }

    const info = document.createElement("div");
    info.classList.add("item-info");

    const nome = document.createElement("span");
    nome.classList.add("item-texto");
    nome.textContent = compra.nome;

    const qtd = document.createElement("span");
    qtd.classList.add("item-qtd");
    qtd.textContent = compra.quantidade;

    info.append(nome, qtd);

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.classList.add("btn-editar");
    btnEditar.textContent = "Editar";

    li.addEventListener("click", () => {
        compra.comprado = !compra.comprado;
        li.classList.toggle("item-comprado");
        salvarCompras();
    });

    btnEditar.addEventListener("click", (evento) => {
        evento.stopPropagation();

        const novoNome = prompt("Digite o novo nome do item:", compra.nome);
        if (novoNome === null) return;

        const nomeLimpo = novoNome.trim();
        if (!nomeLimpo) return;

        compra.nome = nomeLimpo;
        nome.textContent = nomeLimpo;
        salvarCompras();
    });

    li.append(info, btnEditar);
    return li;
}

function renderizarCompras() {
    listaCompras.innerHTML = "";

    compras.forEach((compra) => {
        const elementoCompra = criarElementoCompra(compra);
        listaCompras.append(elementoCompra);
    });
}

renderizarCompras();

btnAbrirForm.addEventListener("click", () => {
    formCompra.classList.toggle("hidden");
});

formCompra.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = inputNome.value.trim();
    const quantidade = inputQuantidade.value.trim();

    if (!nome || !quantidade) return;

    const novaCompra = {
        nome: nome,
        quantidade: quantidade,
        comprado: false
    };

    compras.push(novaCompra);
    salvarCompras();

    const elementoCompra = criarElementoCompra(novaCompra);
    listaCompras.append(elementoCompra);

    formCompra.reset();
    formCompra.classList.add("hidden");
});

function removerCompras(somenteComprados) {
    const seletor = somenteComprados
        ? ".item-comprado"
        : ".item-compra";

    document.querySelectorAll(seletor).forEach((elemento) => {
        elemento.remove();
    });

    compras = somenteComprados
        ? compras.filter((compra) => !compra.comprado)
        : [];

    salvarCompras();
}

btnRemoverComprados.addEventListener("click", () => removerCompras(true));
btnLimparLista.addEventListener("click", () => removerCompras(false));