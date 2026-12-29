const URL_BASE = "http://localhost:3000";

const api = {
    async buscarReceitas() {
        try {
            const response = await axios.get(`${URL_BASE}/receitas`);
            return response.data;
        } catch (error) {
            console.error("Erro ao buscar receitas:", error);
            throw error;
        }
    },

    async salvarReceita(receita) {
        try {
            const response = await axios.post(`${URL_BASE}/receitas`, receita);
            return response.data;
        } catch (error) {
            console.error("Erro ao salvar receita:", error);
            throw error;
        }
    }
};

export default api;