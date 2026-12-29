// Para facilitar a navegação em uma lista de vídeos já renderizada na tela (estilo VidFlow), o usuário deve
// conseguir filtrar os títulos instantaneamente enquanto digita na barra de pesquisa.
// Escute o evento input no campo .pesquisar__input e percorra os cards .videos__item : compare
// o título em minúsculas usando .toLowerCase().includes(. ) e alterne video.style.display
// entre "block" e "none" .

const barraDePesquisa = document.querySelector(".pesquisar_input");
const videos = document.querySelectorAll(".videos__item");

barraDePesquisa.addEventListener("input", () => {
    const valorFiltro = barraDePesquisa.value.toLowerCase();

    videos.forEach((video) => {
        const titulo = video.querySelector(".titulo-video").textContent.toLowerCase();

        if (titulo.includes(valorFiltro)) {
            video.style.display = "block";
        } else {
            video.style.display = "none";
        }
    });
}); 