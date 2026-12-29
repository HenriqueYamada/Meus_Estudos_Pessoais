// Quando o usuário pesquisa por um termo que não existe no catálogo, a tela não deve simplesmente
// ficar em branco: é importante informar quantos resultados foram encontrados ou exibir um aviso
// amigável.
// Após aplicar o filtro de pesquisa nos cards, conte quantos elementos estão visíveis ( display !
// "none" ) e atualize o texto de #status-busca com a contagem ou com "Nenhum resultado
// encontrado." .

const barraDePesquisa = document.querySelector(".pesquisar_input");
const statusBusca = document.querySelector("#status-busca");
const cursos = document.querySelectorAll(".curso-card");

function filtrarCursos() {
    const valorFiltro = barraDePesquisa.value.toLowerCase();
    let visiveis = 0;

    cursos.forEach((curso) => {
        const titulo = curso.querySelector(".titulo-curso").textContent.toLowerCase();

        if (titulo.includes(valorFiltro)) {
            curso.style.display = "block";
            visiveis++;
        } else {
            curso.style.display = "none";
        }
    });

    if (visiveis === 0) {
        statusBusca.textContent = "Nenhum resultado encontrado.";
    } else if (visiveis === 1) {
        statusBusca.textContent = "1 resultado encontrado.";
    } else {
        statusBusca.textContent = `${visiveis} resultados encontrados.`;
    }
}

barraDePesquisa.addEventListener("input", filtrarCursos);

filtrarCursos();