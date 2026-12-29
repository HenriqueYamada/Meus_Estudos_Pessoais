// Um portal de notícias busca as manchetes do dia em noticias.json e precisa gerar os cards HTML
// dinamicamente dentro da lista .noticias__lista .
// Crie uma função assíncrona que busque o JSON e, usando .forEach() , concatene em
// lista.innerHTML += . um <li class="noticia-card"> contendo título, resumo e data de cada
// notícia

const listaNoticias = document.querySelector(".noticias__lista")

async function carregarNoticias() {
    try {
        const resposta = await fetch("noticias.json")

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar as notícias");
        }

        const noticias = await resposta.json()

        noticias.forEach((noticia) => {
            listaNoticias.innerHTML += `
                <li class="noticia-card">
                    <h3>${noticia.titulo}</h3>
                    <p>${noticia.resumo}</p>
                    <span>${noticia.data}</span>
                </li>
            `;
        });

    } catch (erro) {
        listaNoticias.innerHTML = `Houve um erro ao carregar os dados: ${erro}`;
    }
}

carregarNoticias()