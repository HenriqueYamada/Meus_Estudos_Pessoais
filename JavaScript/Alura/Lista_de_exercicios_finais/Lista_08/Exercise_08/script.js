// Um aplicativo offline-first carrega seus dados iniciais de um arquivo catalogo.json apenas na
// primeira visita do usuário. Nas visitas seguintes, ele lê diretamente do localStorage para preservar
// as alterações feitas.
// Crie uma função async function inicializarDados() que verifique
// localStorage.getItem("catalogo") . Se for nulo, faça fetch("./catalogo.json") , salve o
// resultado no localStorage e renderize; caso já exista, use os dados salvos sem fazer nova requisição.

const listaCatalogo = document.querySelector(".catalogo_lista");
const CHAVE_STORAGE = "catalogo";

function renderizarCatalogo(itens) {
    listaCatalogo.innerHTML = "";

    itens.forEach((item) => {
        listaCatalogo.innerHTML += `
            <li class="catalogo-card">
                <h3>${item.nome}</h3>
                <span>R$ ${item.preco.toFixed(2)}</span>
            </li>
        `;
    });
}

async function inicializarDados() {
    const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);

    if (dadosSalvos !== null) {
        console.log("Dados carregados do localStorage (sem fetch).");
        const catalogo = JSON.parse(dadosSalvos);
        renderizarCatalogo(catalogo);
        return;
    }

    try {
        console.log("localStorage vazio. Buscando ./catalogo.json...");
        const resposta = await fetch("./catalogo.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o catálogo.");
        }

        const catalogo = await resposta.json();
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(catalogo));
        renderizarCatalogo(catalogo);
    } catch (error) {
        listaCatalogo.innerHTML = `Houve um erro ao carregar os dados: ${error}`;
    }
}

inicializarDados();