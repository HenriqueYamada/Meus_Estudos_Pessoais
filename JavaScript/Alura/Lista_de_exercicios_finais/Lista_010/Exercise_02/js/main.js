import api from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#form-receita");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const titulo = document.querySelector("#input-titulo").value.trim();
        const categoria = document.querySelector("#input-categoria").value.trim();

        try {
            const receitaCriada = await api.salvarReceita({ titulo, categoria });
            console.log("Receita salva no db.json:", receitaCriada);
            formulario.reset();
        } catch (error) {
            alert("Não foi possível salvar a receita.");
        }
    });
});