// Você está construindo a página de catálogo de uma plataforma de estudos (no mesmo estilo do
// projeto VidFlow). Os cursos estão armazenados em um arquivo cursos.json local e precisam ser
// carregados dinamicamente na tela.
// Desenvolva a lógica em JavaScript que: (1) busque cursos.json usando fetch() com async/await
// e try/catch ; (2) renderize os cards dentro de .cursos__lista usando innerHTML ; e (3) permita
// filtrar os cursos em tempo real pelo campo de busca ( input + .includes() ) e pelos botões de
// categoria ( Front-end , Back-end , Todos ).

const barraDePesquisa = document.querySelector(".pesquisar_input");
const cursosLista = document.querySelector(".cursos_lista");
const botoesCategoria = document.querySelectorAll(".btn-categoria");

let categoriaAtiva = "Todos";

function filtrarCursos() {
    const valorFiltro = barraDePesquisa.value.toLowerCase();
    const cards = document.querySelectorAll(".curso-card");

    cards.forEach((card) => {
        const titulo = card.querySelector(".titulo-curso").textContent.toLowerCase();
        const categoria = card.querySelector(".categoria-curso").textContent.toLowerCase();

        const bateTexto = titulo.includes(valorFiltro);
        const bateCategoria =
            categoriaAtiva === "Todos" ||
            categoria.includes(categoriaAtiva.toLowerCase());

        if (bateTexto && bateCategoria) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

async function carregarCursos() {
    try {
        const resposta = await fetch("./cursos.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os cursos");
        }

        const cursos = await resposta.json();

        cursos.forEach((curso) => {
            cursosLista.innerHTML += `
                <li class="curso-card">
                    <h3 class="titulo-curso">${curso.titulo}</h3>
                    <p class="categoria-curso">${curso.categoria}</p>
                    <span>${curso.cargaHoraria}h</span>
                </li>
            `;
        });
    } catch (error) {
        cursosLista.innerHTML = `Houve um erro ao carregar os dados: ${error}`;
    }
}

barraDePesquisa.addEventListener("input", filtrarCursos);

botoesCategoria.forEach((botao) => {
    botao.addEventListener("click", () => {
        categoriaAtiva = botao.getAttribute("name");
        filtrarCursos();
    });
});

carregarCursos();