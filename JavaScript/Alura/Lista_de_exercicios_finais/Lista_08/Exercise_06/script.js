const botoesCategoria = document.querySelectorAll(".btn-categoria");
const receitas = document.querySelectorAll(".receita-card");

function filtrarPorCategoria(filtro) {
    const filtroLower = filtro.toLowerCase();

    receitas.forEach((receita) => {
        const categoria = receita.querySelector(".categoria").textContent.toLowerCase();

        if (filtroLower === "tudo" || categoria.includes(filtroLower)) {
            receita.style.display = "block";
        } else {
            receita.style.display = "none";
        }
    });
}

botoesCategoria.forEach((botao) => {
    botao.addEventListener("click", () => {
        const nomeCategoria = botao.getAttribute("name");
        filtrarPorCategoria(nomeCategoria);
    });
});