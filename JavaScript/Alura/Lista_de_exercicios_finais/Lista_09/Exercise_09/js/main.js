import api from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#form-item");
    const btnTestar404 = document.querySelector("#btn-testar-404");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const titulo = document.querySelector("#input-titulo").value.trim();
        if (!titulo) {
            alert("Digite um título antes de enviar.");
            return;
        }

        try {
            await api.salvarItem({ titulo });
            formulario.reset(); // Só limpa se o POST der certo
        } catch (error) {
            console.error("Falha no envio; formulário preservado:", error);
        }
    });

    btnTestar404.addEventListener("click", async () => {
        try {
            await api.buscarPorUrl("http://localhost:3000/endpoint-inexistente");
        } catch (error) {
            console.error("Erro 404 capturado:", error);
        }
    });
});