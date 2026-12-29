import api from "./api.js";

async function iniciar() {
    const receitas = await api.buscarReceitas();
    console.log(receitas);
}

iniciar();