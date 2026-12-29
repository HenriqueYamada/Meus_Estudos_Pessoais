import ui from "./ui.js";

const produtosExemplo = [
    { nome: "Mouse", preco: 100, quantidade: 2 },
    { nome: "Monitor", preco: 800, quantidade: 6 }
];

document.addEventListener("DOMContentLoaded", () => {
    ui.atualizarResumo(produtosExemplo);
});