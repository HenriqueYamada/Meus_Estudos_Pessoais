// Em uma página de registro de lembretes, o usuário digita um texto no formulário e, ao enviar, o novo
// item deve ser criado dinamicamente no DOM sem recarregar a página.
// Escute o evento submit do formulário #form-lembrete com evento.preventDefault() , crie um
// <li> e um <p> usando document.createElement() , preencha com textContent e adicione à lista
// #lista-lembretes usando .append() .

const form = document.querySelector("#form-lembrete");
const input = document.querySelector("#input-lembrete");
const lista = document.querySelector("#lista-lembretes");

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const paragrafo = document.createElement("p")
    const item = document.createElement("li")

    paragrafo.textContent = input.value
    input.value = ""

    item.append(paragrafo)
    lista.append(item)
})