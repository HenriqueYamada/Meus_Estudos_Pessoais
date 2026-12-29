import api from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#btn-buscar").addEventListener("click", async () => {
        const receita = await api.buscarPorId("1");
        console.log("Receita encontrada:", receita);
    });

    document.querySelector("#btn-editar").addEventListener("click", async () => {
        const atualizada = await api.editar({
            id: "1",
            titulo: "Bolo de Chocolate",
            categoria: "Doces"
        });
        console.log("Receita atualizada:", atualizada);
    });

    document.querySelector("#btn-excluir").addEventListener("click", async () => {
        await api.excluir("2");
        console.log("Receita de ID 2 excluída.");
    });
});