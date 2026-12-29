// Para ajudar na concentração durante a leitura, você vai adicionar um interruptor (checkbox) que liga e
// desliga uma trilha sonora em loop contínuo.
// Crie uma instância com const musica = new Audio("./sons/ambiente.mp3") , configure
// musica.loop = true e escute o evento change do input #alternar-musica para chamar
// musica.play() ou musica.pause() verificando musica.paused .

{/* <input type="checkbox" id="alternar-musica" / Música Ambiente */}

const alternarMusica = document.querySelector("#alternar-musica")
const musica = new Audio("./sons/ambiente.mp3")
musica.loop = true

alternarMusica.addEventListener("change", () => {
    if (musica.paused) {
        musica.play()
    } else {
        musica.pause()
    }
})