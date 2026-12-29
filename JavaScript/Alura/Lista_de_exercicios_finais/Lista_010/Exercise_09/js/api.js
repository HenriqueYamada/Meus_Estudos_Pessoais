const URL_BASE = "http://localhost:3000/produtos";

const api = {
    async salvarProduto(produto) {
        try {
            const response = await axios.post(URL_BASE, produto);
            return response.data;
        } catch (error) {
            console.error("Erro ao salvar produto:", error);
            throw error;
        }
    }
};

export default api;