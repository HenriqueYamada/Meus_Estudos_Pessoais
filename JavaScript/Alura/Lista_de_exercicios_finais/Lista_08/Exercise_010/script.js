// Exercício 80 [CRUD #2] — Biblioteca Pessoal de Livros
// Implemente aqui a carga inicial via fetch("./livros.json"), busca/filtros e CRUD no localStorage (chave: "biblioteca").

const CHAVE_STORAGE = "biblioteca";

const formLivro = document.querySelector("#form-livro");
const inputTitulo = document.querySelector("#input-titulo");
const inputAutor = document.querySelector("#input-autor");
const inputCategoria = document.querySelector("#input-categoria");
const selectStatus = document.querySelector("#select-status");

const inputBusca = document.querySelector("#input-busca");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const statusContagem = document.querySelector("#status-contagem");
const listaLivros = document.querySelector("#lista-livros");

let livros = [];
let statusAtivo = "Todos";

function salvarNoStorage() {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(livros));
}

function obterClasseStatus(status) {
    if (status === "Quero Ler") return "status-quero-ler";
    if (status === "Lendo") return "status-lendo";
    return "status-lido";
}

function obterProximoStatus(statusAtual) {
    if (statusAtual === "Quero Ler") return "Lendo";
    if (statusAtual === "Lendo") return "Lido";
    return "Quero Ler";
}

function atualizarContagem(quantidade) {
    if (quantidade === 0) {
        statusContagem.textContent = "Nenhum livro encontrado.";
    } else if (quantidade === 1) {
        statusContagem.textContent = "1 livro encontrado.";
    } else {
        statusContagem.textContent = `${quantidade} livros encontrados.`;
    }
}

function renderizarLivros() {
    const termoBusca = inputBusca.value.trim().toLowerCase();

    const livrosFiltrados = livros.filter((livro) => {
        const bateTexto =
            livro.titulo.toLowerCase().includes(termoBusca) ||
            livro.autor.toLowerCase().includes(termoBusca);
        const bateStatus =
            statusAtivo === "Todos" || livro.status === statusAtivo;

        return bateTexto && bateStatus;
    });

    atualizarContagem(livrosFiltrados.length);
    listaLivros.innerHTML = "";

    livrosFiltrados.forEach((livro) => {
        const classeStatus = obterClasseStatus(livro.status);
        const proximoStatus = obterProximoStatus(livro.status);

        listaLivros.innerHTML += `
            <li class="card-livro" data-id="${livro.id}">
                <div>
                    <h3>${livro.titulo}</h3>
                    <p class="card-autor">${livro.autor}</p>
                    <div>
                        <span class="card-categoria">${livro.categoria}</span>
                        <span class="card-status ${classeStatus}">${livro.status}</span>
                    </div>
                </div>
                <div class="card-acoes">
                    <button type="button" class="btn-avancar-status" data-id="${livro.id}">
                        Mover para ${proximoStatus}
                    </button>
                    <button type="button" class="btn-excluir" data-id="${livro.id}">
                        Excluir
                    </button>
                </div>
            </li>
        `;
    });
}

function adicionarLivro(evento) {
    evento.preventDefault();

    const novoLivro = {
        id: Date.now(),
        titulo: inputTitulo.value.trim(),
        autor: inputAutor.value.trim(),
        categoria: inputCategoria.value.trim(),
        status: selectStatus.value
    };

    livros.push(novoLivro);
    salvarNoStorage();
    renderizarLivros();
    formLivro.reset();
}

function avancarStatus(id) {
    const livro = livros.find((item) => item.id === id);
    if (!livro) return;

    livro.status = obterProximoStatus(livro.status);
    salvarNoStorage();
    renderizarLivros();
}

function excluirLivro(id) {
    livros = livros.filter((item) => item.id !== id);
    salvarNoStorage();
    renderizarLivros();
}

async function inicializarBiblioteca() {
    const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);

    if (dadosSalvos !== null) {
        livros = JSON.parse(dadosSalvos);
        renderizarLivros();
        return;
    }

    try {
        const resposta = await fetch("./livros.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o arquivo livros.json.");
        }

        livros = await resposta.json();
        salvarNoStorage();
        renderizarLivros();
    } catch (error) {
        listaLivros.innerHTML = `<li class="card-livro">Houve um erro ao carregar os dados: ${error}</li>`;
    }
}

formLivro.addEventListener("submit", adicionarLivro);
inputBusca.addEventListener("input", renderizarLivros);

botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach((b) => b.classList.remove("active"));
        botao.classList.add("active");
        statusAtivo = botao.dataset.status;
        renderizarLivros();
    });
});

listaLivros.addEventListener("click", (evento) => {
    const id = Number(evento.target.dataset.id);
    if (!id) return;

    if (evento.target.classList.contains("btn-avancar-status")) {
        avancarStatus(id);
    } else if (evento.target.classList.contains("btn-excluir")) {
        excluirLivro(id);
    }
});

inicializarBiblioteca();