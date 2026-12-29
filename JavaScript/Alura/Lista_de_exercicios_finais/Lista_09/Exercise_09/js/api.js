const URL_BASE = "http://localhost:3000/itens";

const api = {
    async buscarPorUrl(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Erro na requisição HTTP: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert(`Erro ao buscar dados (${error.message}).`);
            throw error;
        }
    },

    async buscarItens() {
        return this.buscarPorUrl(URL_BASE);
    },

    async buscarPorId(id) {
        return this.buscarPorUrl(`${URL_BASE}/${id}`);
    },

    async salvarItem(item) {
        try {
            const response = await fetch(URL_BASE, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(item)
            });
            if (!response.ok) {
                throw new Error(`Erro na requisição HTTP: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert("Erro ao salvar. Os dados do formulário foram mantidos.");
            throw error;
        }
    },

    async editarItem(item) {
        try {
            const response = await fetch(`${URL_BASE}/${item.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(item)
            });
            if (!response.ok) {
                throw new Error(`Erro na requisição HTTP: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert("Erro ao editar. Os dados do formulário foram mantidos.");
            throw error;
        }
    },

    async excluirItem(id) {
        try {
            const response = await fetch(`${URL_BASE}/${id}`, {
                method: "DELETE"
            });
            if (!response.ok) {
                throw new Error(`Erro na requisição HTTP: ${response.status}`);
            }
        } catch (error) {
            alert("Erro ao excluir o registro.");
            throw error;
        }
    }
};

export default api;