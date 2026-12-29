// Em um comparador de cursos e workshops, o usuário pode combinar ao mesmo tempo: uma palavrachave no título, uma categoria específica e um valor máximo de investimento.
// Crie uma função aplicarFiltros() que leia os valores atuais da busca, do <select> de categoria e
// do input numérico de preço máximo, filtrando o array carregado via fetch() com .filter() e rerenderizando apenas os cards que atendem às três condições juntas.

const barraDePesquisa = document.querySelector(".pesquisar_input");
const selectCategoria = document.querySelector(".categoria_select");
const inputPrecoMaximo = document.querySelector(".preco_maximo");
const cursosLista = document.querySelector(".cursos_lista");

let todosCursos = [];

function renderizarCursos(lista) {
    cursosLista.innerHTML = "";

    if (lista.length === 0) {
        cursosLista.innerHTML = `<li class="aviso-vazio">Nenhum curso encontrado.</li>`;
        return;
    }

    lista.forEach((curso) => {
        cursosLista.innerHTML += `
            <li class="curso-card">
                <h3 class="titulo-curso">${curso.titulo}</h3>
                <p class="categoria-curso">${curso.categoria}</p>
                <span>R$ ${curso.preco.toFixed(2)}</span>
            </li>
        `;
    });
}

function aplicarFiltros() {
    const textoBusca = barraDePesquisa.value.toLowerCase();
    const categoriaSelecionada = selectCategoria.value;
    const precoMaximoTexto = inputPrecoMaximo.value;

    const cursosFiltrados = todosCursos.filter((curso) => {
        const bateTexto = curso.titulo.toLowerCase().includes(textoBusca);
        const bateCategoria =
            categoriaSelecionada === "Todos" ||
            curso.categoria === categoriaSelecionada;
        const batePreco =
            precoMaximoTexto === "" || curso.preco <= Number(precoMaximoTexto);

        return bateTexto && bateCategoria && batePreco;
    });

    renderizarCursos(cursosFiltrados);
}

async function carregarCursos() {
    try {
        const resposta = await fetch("./cursos.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os cursos.");
        }

        todosCursos = await resposta.json();
        renderizarCursos(todosCursos);
    } catch (error) {
        cursosLista.innerHTML = `Houve um erro ao carregar os dados: ${error}`;
    }
}

barraDePesquisa.addEventListener("input", aplicarFiltros);
selectCategoria.addEventListener("change", aplicarFiltros);
inputPrecoMaximo.addEventListener("input", aplicarFiltros);

carregarCursos();