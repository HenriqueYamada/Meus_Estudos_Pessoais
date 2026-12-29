// Você está construindo a página inicial de um aplicativo de estudos. Ao clicar em um botão de boasvindas, o título principal deve ganhar um destaque em negrito e a imagem do banner deve ser
// trocada.
// Crie um script que selecione .app__title , .app__image e #btn-iniciar com querySelector e,
// no evento click , altere o texto usando innerHTML e troque o atributo src da imagem usando
// setAttribute() .

const titulo = document.querySelector(".app__title");
const imagem = document.querySelector(".app__image");
const botaoIniciar = document.querySelector("#btn-iniciar");

botaoIniciar.addEventListener("click", () => {
    titulo.innerHTML = "Foco total, <strong>bons estudos!</strong>"
    imagem.setAttribute("src", "./imagens/foco.png")
})