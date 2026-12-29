const URL_BASE = "http://localhost:3000/contatos";

const api = {
    async buscarContatos() {
        try {
            const response = await fetch(URL_BASE);
            return await response.json();
        } catch (error) {
            console.error("Erro ao buscar contatos:", error);
            throw error;
        }
    }
};

export default api;
