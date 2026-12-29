// Exercício 95 [CRUD #4] — Camada de API com axios (GET, POST, PUT, DELETE)
// Endpoint base esperado: http://localhost:3000/receitas

const URL_BASE = "http://localhost:3000/receitas";

const api = {
    async buscarReceitas() {
        try {
            const response = await axios.get(URL_BASE);
            return response.data;
        } catch (error) {
            console.error("Erro ao buscar receitas:", error);
            throw error;
        }
    },

    async buscarReceitaPorId(id) {
        try {
            const response = await axios.get(`${URL_BASE}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erro ao buscar receita ${id}:`, error);
            throw error;
        }
    },

    async salvarReceita(receita) {
        try {
            const response = await axios.post(URL_BASE, receita);
            return response.data;
        } catch (error) {
            console.error("Erro ao salvar receita:", error);
            throw error;
        }
    },

    async editarReceita(receita) {
        try {
            const response = await axios.put(`${URL_BASE}/${receita.id}`, receita);
            return response.data;
        } catch (error) {
            console.error(`Erro ao editar receita ${receita.id}:`, error);
            throw error;
        }
    },

    async excluirReceita(id) {
        try {
            await axios.delete(`${URL_BASE}/${id}`);
        } catch (error) {
            console.error(`Erro ao excluir receita ${id}:`, error);
            throw error;
        }
    }
};

export default api;