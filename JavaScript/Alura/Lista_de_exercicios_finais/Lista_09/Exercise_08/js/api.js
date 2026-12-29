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

    async excluirItem(id) {
        try {
            const response = await fetch(`${URL_BASE}/${id}`, {
                method: "DELETE"
            });
            if (!response.ok) throw new Error("Erro ao excluir item.");
        } catch (error) {
            alert("Erro ao excluir item.");
            throw error;
        }
    }
};

export default api;