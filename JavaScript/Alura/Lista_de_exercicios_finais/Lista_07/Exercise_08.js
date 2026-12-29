// Um bloco de notas rápido no navegador não pode perder as anotações quando o usuário atualiza a
// página (F5). Para isso, os dados precisam ser salvos em formato JSON no localStorage .
// Inicialize o array let notas = JSON.parse(localStorage.getItem("notas")) | [] , renderize as
// notas existentes ao abrir a página e, ao enviar uma nova nota no formulário, adicione ao array, salve
// com localStorage.setItem("notas", JSON.stringify(notas)) e renderize na tela.

const form = document.querySelector("#form-nota");
const input = document.querySelector("#input-nota");
const lista = document.querySelector("#lista-notas");

// 1. Recupera as notas salvas (ou começa com array vazio)
let notas = JSON.parse(localStorage.getItem("notas")) || [];

// 2. Função para salvar o array atualizado no localStorage
function salvarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));
}

// 3. Função para desenhar todas as notas na tela
function renderizarNotas() {
    lista.innerHTML = ""; // limpa a lista antes de redesenhar para não duplicar

    notas.forEach((nota) => {
        const item = document.createElement("li");
        item.textContent = nota.texto;
        lista.append(item);
    });
}

// 4. Evento de envio do formulário
form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const texto = input.value.trim();
    if (!texto) return;

    notas.push({ texto: texto });
    salvarNotas();
    renderizarNotas();

    input.value = "";
});

// 5. Renderiza o que já estava salvo assim que a página abre
renderizarNotas();