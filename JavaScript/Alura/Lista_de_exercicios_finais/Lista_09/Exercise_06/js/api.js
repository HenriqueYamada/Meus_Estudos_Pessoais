const URL_BASE = "http://localhost:3000/itens";

const api = {
    async buscarItens() {
        try {
            const response = await fetch(URL_BASE);
            if (!response.ok) throw new Error("Erro ao buscar itens.");
            return await response.json();
        } catch (error) {
            alert("Erro ao carregar itens.");
            throw error;
        }
    },

    async buscarPorId(id) {
        try {
            const response = await fetch(`${URL_BASE}/${id}`);
            if (!response.ok) throw new Error("Erro ao buscar item por ID.");
            return await response.json();
        } catch (error) {
            alert("Erro ao buscar o registro.");
            throw error;
        }
    }
};

export default api;