import api from "./api.js";

const ui = {
    async renderizarItens() {
        const lista = document.querySelector("#lista-itens");
        const mensagemVazia = document.querySelector("#mensagem-vazia");

        lista.innerHTML = "";

        try {
            const itens = await api.buscarItens();

            if (itens.length === 0) {
                mensagemVazia.style.display = "block";
                return;
            }

            mensagemVazia.style.display = "none";

            itens.forEach((item) => {
                lista.innerHTML += `
                    <li data-id="${item.id}">
                        <h3>${item.nome}</h3>
                    </li>
                `;
            });
        } catch (error) {
            alert("Erro ao renderizar itens.");
        }
    }
};

export default ui;