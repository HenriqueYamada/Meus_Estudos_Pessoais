import api from "./api.js";

const ui = {
    async renderizarReceitas() {
        const lista = document.querySelector("#lista-receitas");
        lista.innerHTML = "";

        try {
            const receitas = await api.buscarReceitas();

            receitas.forEach((receita) => {
                lista.innerHTML += `
                    <li class="card-receita" data-id="${receita.id}">
                        <h3 class="receita-titulo">${receita.titulo}</h3>
                        <p class="receita-ingredientes">${receita.ingredientes}</p>
                    </li>
                `;
            });
        } catch (error) {
            alert("Não foi possível carregar as receitas.");
        }
    }
};

export default ui;