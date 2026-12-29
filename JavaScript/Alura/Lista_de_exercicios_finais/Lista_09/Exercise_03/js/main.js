import api from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#form-item");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nome = document.querySelector("#input-nome").value.trim();
        const especie = document.querySelector("#input-especie").value.trim();

        const itemCriado = await api.salvarItem({ nome, especie });
        console.log("Registro criado pela API:", itemCriado);

        formulario.reset();
    });
});