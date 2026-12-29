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

    async buscarPorId(id) {
        try {
            const response = await axios.get(`${URL_BASE}/receitas/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erro ao buscar receita ${id}:`, error);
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
    },

    async editar(item) {
        try {
            const response = await axios.put(`${URL_BASE}/receitas/${item.id}`, item);
            return response.data;
        } catch (error) {
            console.error(`Erro ao editar receita ${item.id}:`, error);
            throw error;
        }
    },

    async excluir(id) {
        try {
            await axios.delete(`${URL_BASE}/receitas/${id}`);
        } catch (error) {
            console.error(`Erro ao excluir receita ${id}:`, error);
            throw error;
        }
    }
};

export default api;