const URL_BASE = "http://localhost:3000/itens";

const api = {
    async buscarItens() {
        try {
            const response = await fetch(URL_BASE);
            return await response.json();
        } catch (error) {
            console.error("Erro ao buscar itens:", error);
            throw error;
        }
    }
};

export default api;