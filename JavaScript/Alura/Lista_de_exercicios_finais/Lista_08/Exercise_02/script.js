// Em aplicações reais, arquivos JSON podem falhar ao carregar ou conter registros incompletos (por
// exemplo, um vídeo sem categoria definida). O sistema precisa capturar esses problemas sem quebrar a
// interface.
// Envolva o fetch() em um bloco try/catch . Caso !resposta.ok ou algum item tenha categoria
// = "" , lance um erro com throw new Error(. ) e exiba a mensagem de erro dentro do container
// .videos__container .

const listaVideos = document.querySelector(".videos__container");

async function carregarVideos() {
    try {
        const resposta = await fetch("videos.json")

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os vídeos");
        }

        const videos = await resposta.json()

        videos.forEach((video) => {
            if (video.categoria === "") {
                throw new Error("Item sem categoria definida")
            }

            console.log(`${video.titulo} - ${video.categoria}`)
        })
    } catch (erro) {
        listaVideos.innerHTML = `Houve um erro ao carregar os dados: ${erro}`;
    }
}

carregarVideos();