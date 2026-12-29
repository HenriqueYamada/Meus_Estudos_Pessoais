// Exercício 100 [CRUD #5] — Camada de API com axios (GET, POST, PUT, DELETE)
// Endpoint base esperado: http://localhost:3000/produtos

const URL_BASE = "http://localhost:3000/produtos";

const api = {
    async buscarProdutos() {
        try {
            const response = await axios.get(URL_BASE);
            return response.data;
        } catch (error) {
            console.error("Erro ao buscar produtos:", error);
            throw error;
        }
    },

    async buscarProdutoPorId(id) {
        try {
            const response = await axios.get(`${URL_BASE}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erro ao buscar produto ${id}:`, error);
            throw error;
        }
    },

    async salvarProduto(produto) {
        try {
            const response = await axios.post(URL_BASE, produto);
            return response.data;
        } catch (error) {
            console.error("Erro ao salvar produto:", error);
            throw error;
        }
    },

    async editarProduto(produto) {
        try {
            const response = await axios.put(`${URL_BASE}/${produto.id}`, produto);
            return response.data;
        } catch (error) {
            console.error(`Erro ao editar produto ${produto.id}:`, error);
            throw error;
        }
    },

    async excluirProduto(id) {
        try {
            await axios.delete(`${URL_BASE}/${id}`);
        } catch (error) {
            console.error(`Erro ao excluir produto ${id}:`, error);
            throw error;
        }
    }
};

export default api;