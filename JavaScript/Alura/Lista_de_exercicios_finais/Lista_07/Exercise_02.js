// Um leitor de artigos precisa de um botão para alternar entre o modo claro e o modo escuro de forma
// prática, atualizando também o texto do próprio botão.
// Crie um evento de click no botão #btn-tema que utilize
// document.body.classList.toggle("dark-mode") e atualize o textContent do botão conforme o
// estado atual.

// <button id="btn-tema">Ativar Modo Escuro</button>

const botao = document.querySelector("#btn-tema");

botao.addEventListener("click", () => {
    const modoEscuroAtivo = document.body.classList.toggle("dark-mode");

    botao.textContent = modoEscuroAtivo
        ? "Ativar Modo Claro"
        : "Ativar Modo Escuro";
});