import api from "./api.js";

async function iniciar() {
    const contatos = await api.buscarContatos();
    console.log(contatos);
}

iniciar();